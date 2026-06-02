// Populates the download buttons from the latest GitHub release and highlights
// the visitor's OS. Requires the app repo to be PUBLIC (the API + asset URLs are
// fetched unauthenticated). On any failure the buttons keep their default href
// pointing at the releases page, so the page still works.

(function () {
  'use strict'

  var OWNER = 'gfoiani'
  var REPO = 'kindle-organizer'
  var API = 'https://api.github.com/repos/' + OWNER + '/' + REPO + '/releases/latest'
  var RELEASES = 'https://github.com/' + OWNER + '/' + REPO + '/releases/latest'

  var macBtn = document.getElementById('dl-mac')
  var winBtn = document.getElementById('dl-win')
  var macSub = document.getElementById('dl-mac-sub')
  var winSub = document.getElementById('dl-win-sub')
  var badge = document.getElementById('version-badge')
  var note = document.getElementById('downloads-note')

  function mb(bytes) {
    return (Number.isFinite(bytes) ? Math.round(bytes / 1048576) : '?') + ' MB'
  }

  // ── Highlight the native OS ──
  var ua = navigator.userAgent
  var isWin = /Windows/i.test(ua)
  var isMac = /Macintosh|Mac OS X/i.test(ua)
  if (isWin && winBtn && macBtn) {
    winBtn.classList.remove('btn-secondary')
    winBtn.classList.add('btn-primary')
    macBtn.classList.add('is-muted')
    winBtn.parentNode.insertBefore(winBtn, macBtn) // put the native button first
  } else if (!isMac && macBtn) {
    // Non-mac, non-windows (e.g. Linux): nothing is the obvious primary.
    macBtn.classList.add('is-muted')
  }

  // ── Fill in the real latest-release assets ──
  fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status)
      return r.json()
    })
    .then(function (rel) {
      var tag = rel.tag_name || ''
      var assets = Array.isArray(rel.assets) ? rel.assets : []
      function findAsset(ext) {
        for (var i = 0; i < assets.length; i++) {
          var n = assets[i] && assets[i].name
          if (typeof n === 'string' && n.toLowerCase().endsWith(ext)) return assets[i]
        }
        return null
      }
      var dmg = findAsset('.dmg')
      var exe = findAsset('.exe')

      if (tag && badge) badge.textContent = tag + ' · free & open source'

      if (dmg && macBtn) {
        macBtn.href = dmg.browser_download_url
        if (macSub) macSub.textContent = 'Universal · ' + mb(dmg.size)
      }
      if (exe && winBtn) {
        winBtn.href = exe.browser_download_url
        if (winSub) winSub.textContent = 'Installer · ' + mb(exe.size)
      }

      // Build the note with DOM nodes (never innerHTML with remote strings).
      if (note) {
        note.textContent = 'Latest '
        if (tag) {
          var strong = document.createElement('strong')
          strong.textContent = tag
          note.appendChild(strong)
          note.appendChild(document.createTextNode(' · '))
        }
        var link = document.createElement('a')
        link.href = RELEASES
        link.target = '_blank'
        link.rel = 'noopener'
        link.textContent = 'all assets on GitHub'
        note.appendChild(link)
      }
    })
    .catch(function () {
      // Keep the default hrefs (releases page). Nothing else to do.
    })
})()
