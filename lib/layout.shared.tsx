import { i18n } from './i18n';
import { uiTranslations } from 'fumadocs-ui/i18n';

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .add({
    en: { displayName: 'English' },
    'zh-TW': {
      displayName: '繁體中文',
      'Table of Contents(inline table of contents)': '文章目錄',
      'On this page(table of contents)': '本頁內容',
      'No Headings(table of contents)': '沒有章節標題',
      'Copy Text(code block)(aria-label)': '複製程式碼',
      'Copied Text(code block)(aria-label)': '已複製程式碼',
      'Copy Anchor Link(heading anchor)(aria-label)': '複製章節連結',
      'Copied Anchor Link(heading anchor)(aria-label)': '已複製章節連結',
      'Image Viewer(image zoom)(aria-label)': '圖片檢視器',
      'Close(image zoom)(aria-label)': '關閉圖片',
      'Zoom In(image zoom)(aria-label)': '放大圖片',
      'Zoom Out(image zoom)(aria-label)': '縮小圖片',
      'Skip to Content(skip link)': '跳到內容',
    },
  });
