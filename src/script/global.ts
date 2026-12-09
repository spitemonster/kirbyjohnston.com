import './components'
import ExternalIcon from '../icons/icon--external.svg?raw'
import FileIcon from '../icons/icon--file.svg?raw'

// make the computed font size easily available throughout
window.fontSize = (): number => {
    return Number(
        window
            ?.getComputedStyle(document.body)
            ?.getPropertyValue('font-size')
            ?.match(/\d+/)![0]
    )
}

/**
 * get all links from page content ( excluding navigation)
 */
function tagLinks() {
    const links: HTMLAnchorElement[] = Array.from(
        document.querySelectorAll(
            'a:not(.work-card):not(.client-logo):not(nav a):not(.control-bar a)'
        )
    )

    links.forEach((l: HTMLAnchorElement) => {
        if (!l.href || l.href == '') {
            return
        }
        const linkUrl = new URL(l.href)

        const currentUrl = new URL(window.location.href)

        if (
            linkUrl.hostname != '' &&
            linkUrl.hostname != 'localhost' &&
            linkUrl.hostname != currentUrl.hostname
        ) {
            l.setAttribute('target', '_blank')
            l.classList.add('external')
            l.innerHTML += ExternalIcon
        } else if (linkUrl.href.includes('pdf')) {
            l.setAttribute('target', '_blank');
            l.classList.add('file');
            l.innerHTML += FileIcon;
        }
    })
}

// set body current data attr when frame is updated; moves nav links depending on what is current
function frameIntersectHandler(entries: IntersectionObserverEntry[]) {
    entries.forEach((e) => {
        if (e.isIntersecting) {
            document.body.dataset.current = e.target.id
        }
    })
}

// setup frame intersect observer
function initFrameObserver() {
    const observer = new IntersectionObserver(frameIntersectHandler, {
        threshold: 0.5,
    })

    document.querySelectorAll('.frame').forEach((f) => {
        observer.observe(f)
    })
}

window.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('initialized')
    tagLinks()
    initFrameObserver()
})

window.addEventListener('toggleVisMode', () => {
    const isLightMode = document.documentElement.dataset.theme === 'light';
    document.documentElement.dataset.theme = isLightMode ? 'dark' : 'light';
})