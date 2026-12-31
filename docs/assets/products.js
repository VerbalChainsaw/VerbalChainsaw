// Stable release links are useful without JavaScript. One public API read per
// product on page load refreshes the label; failure keeps the last verified text.
// No polling, credentials, or user data are sent.
document.querySelectorAll("[data-repo]").forEach(async label => {
  label.title = "Last verified release; open GitHub for current version";
  try {
    const repo = encodeURIComponent(label.dataset.repo);
    const response = await fetch("https://api.github.com/repos/VerbalChainsaw/" + repo + "/releases/latest", {
      headers: {Accept: "application/vnd.github+json"}, cache: "default"
    });
    if (!response.ok) return;
    const release = await response.json();
    if (!release.draft && !release.prerelease && typeof release.tag_name === "string" &&
        /^v?[0-9]+\.[0-9]+\.[0-9]+$/.test(release.tag_name)) {
      label.textContent = release.tag_name;
      label.title = "Latest stable GitHub release";
    }
  } catch (_) {
    // Keep the pinned fallback and the real /releases/latest destination.
    label.title = "Last verified release; open GitHub for current version";
  }
});
