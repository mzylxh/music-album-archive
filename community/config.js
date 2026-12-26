(function (root) {
  "use strict";
  const defaults = {
    enabled: true,
    url: "https://wlwvrebktagqmhzdssyn.supabase.co",
    publishableKey: "sb_publishable_k5iYB5yz4ynu9s60HzUGng_Bz4rKY8C",
    turnstileSiteKey: "0x4AAAAAAHCBWHkQEcoPEKev",
    functionRegion: "",
  };
  root.MUSIC_ARCHIVE_SUPABASE_CONFIG = Object.assign(
    defaults,
    root.MUSIC_ARCHIVE_SUPABASE_CONFIG || {},
  );
})(window);
