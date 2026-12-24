// スクリーンショットギャラリーのタブ切替およびライトボックス拡大表示
(function () {
  const screenshots = [
    {
      src: 'images/ss-win-gui.png',
      alt: 'Windows GUI版 Nevanda_5.0.0_32x32タイル使用のプレイ画面',
      caption: 'Windows GUI版（Nevanda_5.0.0_32x32 タイル使用）',
      width: 1209,
      height: 787
    },
    {
      src: 'images/ss-win-curses.png',
      alt: 'Windows curses版のプレイ画面',
      caption: 'Windows curses版（OPTIONS=windowtype:curses,align_message:right 指定）',
      width: 1283,
      height: 588
    },
    {
      src: 'images/ss-win-tty.png',
      alt: 'Windows tty版のプレイ画面',
      caption: 'Windows tty版（クラシックなターミナル表示）',
      width: 1058,
      height: 607
    },
    {
      src: 'images/ss-linux-x11.png',
      alt: 'Linux X11版 デフォルトタイル使用のプレイ画面',
      caption: 'Linux X11版（デフォルトタイル使用）',
      width: 1282,
      height: 891
    },
    {
      src: 'images/ss-linux-qt.png',
      alt: 'Linux Qt版 PixelHackタイル使用のプレイ画面',
      caption: 'Linux Qt版（PixelHack タイル使用）',
      width: 1311,
      height: 780
    }
  ];

  const tabs = Array.from(document.querySelectorAll('.gallery-tab'));
  const galleryImage = document.getElementById('galleryImage');
  const galleryCaption = document.getElementById('galleryCaption');
  const galleryZoomBtn = document.getElementById('galleryZoomBtn');

  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  if (!tabs.length || !galleryImage || !galleryCaption) {
    return;
  }

  let currentIndex = 0;

  // 選択されたインデックスのスクリーンショットをギャラリーに反映
  function selectSlide(index) {
    const normalized = (index + screenshots.length) % screenshots.length;
    currentIndex = normalized;
    const item = screenshots[normalized];

    galleryImage.src = item.src;
    galleryImage.alt = item.alt;
    galleryImage.width = item.width;
    galleryImage.height = item.height;
    galleryCaption.textContent = item.caption;

    tabs.forEach((tab, i) => {
      const isSelected = i === normalized;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    // ライトボックスが開いている場合は中身も同期する
    if (lightbox && !lightbox.hidden) {
      updateLightbox();
    }
  }

  function updateLightbox() {
    const item = screenshots[currentIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = `${currentIndex + 1} / ${screenshots.length} — ${item.caption}`;
  }

  function openLightbox() {
    if (!lightbox) return;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    galleryZoomBtn.focus();
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const index = Number(tab.dataset.index);
      if (!Number.isNaN(index)) {
        selectSlide(index);
      }
    });
  });

  if (galleryZoomBtn) {
    galleryZoomBtn.addEventListener('click', openLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target instanceof HTMLElement && event.target.dataset.close === 'true') {
        closeLightbox();
      }
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => selectSlide(currentIndex - 1));
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => selectSlide(currentIndex + 1));
  }

  // ライトボックス表示中のキーボード操作（Esc / 左右キー）
  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      selectSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      selectSlide(currentIndex + 1);
    }
  });
})();
