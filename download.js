(() => {
  const allowedPrefix =
    "https://github.com/azzuwayed/switchboard-website/releases/download/";
  const requests = new Map();

  function resolveDmg(manifest) {
    const version = manifest?.version;
    const latest = manifest?.latest;
    const appleSiliconOnly = Number(version?.split(".", 1)[0]) >= 2;
    const dmg =
      manifest?.macos?.[appleSiliconOnly ? "arm64" : "universal"]?.dmg;
    const architecture = appleSiliconOnly ? "arm64" : "universal";
    const expectedUrl = `${allowedPrefix}v${version}/Switchboard-v${version}-macos-${architecture}.dmg`;
    if (
      manifest?.schemaVersion !== 1 ||
      !/^\d+\.\d+\.\d+$/.test(version ?? "") ||
      latest !== version ||
      !/^\d+(?:\.\d+){1,2}$/.test(manifest?.minimumSystemVersion ?? "") ||
      (appleSiliconOnly &&
        (Number(manifest.minimumSystemVersion.split(".", 1)[0]) < 27 ||
          Object.keys(manifest?.macos ?? {}).join(",") !== "arm64")) ||
      Object.keys(dmg ?? {})
        .sort()
        .join(",") !== "sha256,sizeBytes,url" ||
      !/^[0-9a-f]{64}$/.test(dmg?.sha256 ?? "") ||
      !Number.isSafeInteger(dmg?.sizeBytes) ||
      dmg.sizeBytes <= 0 ||
      dmg?.url !== expectedUrl
    ) {
      return null;
    }
    return { url: expectedUrl, version };
  }

  async function hydrateDownload(link) {
    try {
      const url = link.dataset.updatesUrl;
      if (!requests.has(url)) {
        requests.set(
          url,
          fetch(url, { cache: "no-store" }).then(async (response) =>
            response.ok ? resolveDmg(await response.json()) : null,
          ),
        );
      }
      const resolved = await requests.get(url);
      if (!resolved) return;
      link.href = resolved.url;
      for (const chip of document.querySelectorAll("[data-version-chip]")) {
        chip.textContent = `v${resolved.version}`;
        chip.hidden = false;
      }
    } catch {
      // Keep the latest-release fallback already rendered in the page.
    }
  }

  for (const link of document.querySelectorAll("[data-switchboard-download]")) {
    void hydrateDownload(link);
  }
})();
