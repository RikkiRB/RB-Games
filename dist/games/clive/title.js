// Adapt the published player's own welcome form, preserving its submit handler and focus.
{
  const observer = new MutationObserver(() => {
    const welcome = document.getElementById('storydev-player-welcome')
    const form = welcome?.querySelector('form')
    if (!form?.querySelector('button')) return
    observer.disconnect()
    const title = form.querySelector('h1')
    title.textContent = 'Clive Coot'
    const subtitle = document.createElement('span')
    subtitle.textContent = 'A Bald-Faced Lie'
    title.append(subtitle)
    form.querySelector('.sd-kicker').textContent = 'RB Games presents'
    const guide = document.createElement('details')
    guide.innerHTML = '<summary>How to play</summary>'
    guide.append(form.querySelector('ol'))
    const controls = document.createElement('div')
    controls.className = 'case-actions'
    controls.append(form.querySelector('button'), guide)
    form.append(controls)
    const credit = document.createElement('div')
    credit.className = 'case-credit'
    credit.textContent = 'Made with StoryDev'
    form.append(credit)
    const art = document.createElement('div')
    art.className = 'case-art'
    art.setAttribute('aria-hidden', 'true')
    welcome.prepend(art)
    welcome.classList.add('case-title')
  })
  observer.observe(document.documentElement, { childList: true, subtree: true })
}
