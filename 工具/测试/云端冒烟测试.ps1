param(
  [string]$ConfigPath = (Join-Path $PSScriptRoot '..\..\community\config.js'),
  [string]$CaptchaToken = ''
)

$ErrorActionPreference = 'Stop'
$config = [IO.File]::ReadAllText((Resolve-Path -LiteralPath $ConfigPath), [Text.Encoding]::UTF8)
$baseUrl = [regex]::Match($config, 'url:\s*"([^"]+)"').Groups[1].Value.TrimEnd('/')
$publishableKey = [regex]::Match($config, 'publishableKey:\s*"([^"]+)"').Groups[1].Value
if (-not $baseUrl -or -not $publishableKey) { throw 'Supabase URL or publishable key is missing.' }

$publicHeaders = @{ apikey = $publishableKey; 'Content-Type' = 'application/json' }
$contentId = $null
$memoryContentId = $null
$recommendationTargetId = $null
$reportSubmitted = $false
$userHeaders = $null
$albumSlug = 'arcade-fire-funeral'
$currentStep = 'initialise'

function Invoke-RestJson {
  param([string]$Method, [string]$Uri, [hashtable]$Headers, [object]$Body)
  $json = if ($null -eq $Body) { $null } else { $Body | ConvertTo-Json -Depth 12 -Compress }
  for ($attempt = 1; $attempt -le 3; $attempt += 1) {
    try {
      if ($null -eq $json) { return Invoke-RestMethod -Method $Method -Uri $Uri -Headers $Headers }
      return Invoke-RestMethod -Method $Method -Uri $Uri -Headers $Headers -Body $json
    }
    catch {
      if ($attempt -eq 3) { throw }
      Start-Sleep -Milliseconds (500 * $attempt)
    }
  }
}

try {
  $currentStep = 'anonymous-sign-in'
  $signupBody = @{}
  if ($CaptchaToken) { $signupBody.gotrue_meta_security = @{ captcha_token = $CaptchaToken } }
  $session = Invoke-RestJson POST "$baseUrl/auth/v1/signup" $publicHeaders $signupBody
  if (-not $session.access_token -or -not $session.user.is_anonymous) { throw 'Anonymous sign-in did not return the expected session.' }
  $userHeaders = @{
    apikey = $publishableKey
    Authorization = "Bearer $($session.access_token)"
    'Content-Type' = 'application/json'
  }

  $currentStep = 'rate-album'
  $scores = @{
    replayDesire = 5; emotionalImpact = 4; durability = 4; albumCohesion = 5
    memorability = 4; novelty = 3; situationalCompanionship = 4; afterglow = 5
  }
  $currentStep = 'favorite-track'
  $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
    action = 'rate_album'; payload = @{ albumSlug = $albumSlug; scores = $scores }; requestId = [guid]::NewGuid().ToString()
  }
  $currentStep = 'mood-tags'
  $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
    action = 'set_favorite_track'; payload = @{ albumSlug = $albumSlug; trackKey = '07' }; requestId = [guid]::NewGuid().ToString()
  }
  $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
    action = 'set_tags'; payload = @{ albumSlug = $albumSlug; tags = @('winter', 'replay') }; requestId = [guid]::NewGuid().ToString()
  }

  $currentStep = 'album-readback'
  $album = Invoke-RestJson POST "$baseUrl/rest/v1/rpc/get_album_community" $userHeaders @{ p_album_slug = $albumSlug }
  $selectedTrack = $album.tracks | Where-Object { $_.selected } | Select-Object -First 1
  if ($album.ratingCount -lt 1 -or $selectedTrack.key -ne '07' -or @($album.my.tags).Count -ne 2) {
    throw 'Album interaction round-trip failed.'
  }

  $currentStep = 'auto-publish'
  $suggestion = '今天天气不错，适合散步。' + ('长内容' * 800)
  $created = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
    action = 'create_content'
    payload = @{ kind = 'site_suggestion'; displayName = '云端冒烟测试'; body = $suggestion; migration = $true }
    requestId = [guid]::NewGuid().ToString()
  }
  $contentId = $created.data.contentId
  if (-not $contentId -or $created.data.status -ne 'published') { throw 'Automatic publication did not accept the unrelated long smoke-test content.' }

  $currentStep = 'memory-without-context-limits'
  $memoryCreated = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
    action = 'create_content'
    payload = @{ kind = 'memory'; albumSlug = $albumSlug; displayName = '云端冒烟测试'; scene = '在公园吃面。'; year = 1901; cityKey = '未收录城市'; migration = $true }
    requestId = [guid]::NewGuid().ToString()
  }
  $memoryContentId = $memoryCreated.data.contentId
  if (-not $memoryContentId -or $memoryCreated.data.status -ne 'published') { throw 'Memory submission was rejected by context or city restrictions.' }

  $currentStep = 'report-content'
  $reportNote = '长说明' * 200
  $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
    action = 'report_content'; payload = @{ contentId = $contentId; reason = 'other'; note = $reportNote }; requestId = [guid]::NewGuid().ToString()
  }
  $reportSubmitted = $true
  $currentStep = 'site-feed-readback'
  $feed = Invoke-RestJson POST "$baseUrl/rest/v1/rpc/get_site_feed" $userHeaders @{ p_cursor_at = $null; p_cursor_id = $null; p_limit = 40 }
  $publishedSuggestion = $feed.items | Where-Object { $_.id -eq $contentId } | Select-Object -First 1
  if (-not $publishedSuggestion -or $publishedSuggestion.body -ne $suggestion) { throw 'Published suggestion was not visible in full in the public feed.' }

  $currentStep = 'withdraw-report'
  $withdrawn = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
    action = 'withdraw_report'; payload = @{ contentId = $contentId }; requestId = [guid]::NewGuid().ToString()
  }
  if (-not $withdrawn.data.withdrawn) { throw 'The reporter could not withdraw the smoke-test report.' }
  $reportSubmitted = $false

  $currentStep = 'recommendation-pool-baseline'
  $poolBefore = Invoke-RestJson POST "$baseUrl/rest/v1/rpc/get_recommendation_pool" $userHeaders @{ p_offset = 0; p_limit = 10 }
  $target = $poolBefore.items | Select-Object -First 1
  $recommendationTargetId = $target.id
  $currentStep = 'recommendation-vote-on'
  $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
    action = 'set_recommendation_vote'; payload = @{ contentId = $target.id; voted = $true }; requestId = [guid]::NewGuid().ToString()
  }
  $currentStep = 'recommendation-vote-readback'
  $poolVoted = Invoke-RestJson POST "$baseUrl/rest/v1/rpc/get_recommendation_pool" $userHeaders @{ p_offset = 0; p_limit = 10 }
  $votedTarget = $poolVoted.items | Where-Object { $_.id -eq $target.id }
  if (-not $votedTarget.voted -or $votedTarget.votes -ne ($target.votes + 1)) { throw 'Recommendation vote round-trip failed.' }
  $currentStep = 'recommendation-vote-off'
  $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
    action = 'set_recommendation_vote'; payload = @{ contentId = $target.id; voted = $false }; requestId = [guid]::NewGuid().ToString()
  }

  [pscustomobject]@{
    anonymous_signin = $true
    rating_roundtrip = $true
    favorite_track_roundtrip = $true
    tags_roundtrip = $true
    auto_publish_roundtrip = $true
    report_roundtrip = $true
    recommendation_vote_roundtrip = $true
    content_id = $contentId
  } | ConvertTo-Json -Compress
}
catch {
  Write-Error "Cloud smoke test failed at '$currentStep': $($_.Exception.Message)"
  throw
}
finally {
  if ($userHeaders -and $recommendationTargetId) {
    try {
      $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
        action = 'set_recommendation_vote'; payload = @{ contentId = $recommendationTargetId; voted = $false }; requestId = [guid]::NewGuid().ToString()
      }
    } catch { Write-Warning 'Smoke-test recommendation vote cleanup failed.' }
  }
  if ($userHeaders -and $memoryContentId) {
    try {
      $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
        action = 'delete_content'; payload = @{ contentId = $memoryContentId }; requestId = [guid]::NewGuid().ToString()
      }
    } catch { Write-Warning 'Smoke-test memory cleanup failed.' }
  }
  if ($userHeaders -and $contentId) {
    if ($reportSubmitted) {
      try {
        $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
          action = 'withdraw_report'; payload = @{ contentId = $contentId }; requestId = [guid]::NewGuid().ToString()
        }
      } catch { Write-Warning 'Smoke-test report cleanup failed.' }
    }
    try {
      $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
        action = 'delete_content'; payload = @{ contentId = $contentId }; requestId = [guid]::NewGuid().ToString()
      }
    } catch { Write-Warning 'Smoke-test content cleanup failed.' }
  }
  if ($userHeaders) {
    try {
      $null = Invoke-RestJson POST "$baseUrl/functions/v1/community" $userHeaders @{
        action = 'clear_album_activity'; payload = @{ albumSlug = $albumSlug }; requestId = [guid]::NewGuid().ToString()
      }
    } catch { Write-Warning 'Smoke-test album activity cleanup failed.' }
  }
}
