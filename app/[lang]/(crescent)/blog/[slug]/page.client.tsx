'use client';

import { useCopyButton } from 'fumadocs-ui/utils/use-copy-button';

/** Copies the full URL of the article. */
export function ShareButton({
  url,
  shareLabel,
  copiedLabel,
}: {
  url: string;
  shareLabel: string;
  copiedLabel: string;
}) {
  const [isChecked, onCopy] = useCopyButton(() => {
    void navigator.clipboard.writeText(`${window.location.origin}${url}`);
  });

  return (
    <button type="button" onClick={onCopy}>
      {isChecked ? copiedLabel : `${shareLabel} ↗`}
    </button>
  );
}
