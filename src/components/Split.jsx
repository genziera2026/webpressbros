import { Fragment } from 'react'

/**
 * Word-mask text. `*highlight*` toggles the accent colour, `|` is a line break.
 * Animated from lib/gsap.js (.split .w > span).
 */
export default function Split({ as: Tag = 'h2', text, className = '', ...rest }) {
  const plain = text.replace(/\*/g, '').replace(/\s*\|\s*/g, ' ')
  return (
    <Tag className={`split ${className}`} aria-label={plain} {...rest}>
      {text.split('*').map((seg, si) =>
        seg.split(' ').filter(Boolean).map((tok, ti) =>
          tok === '|' ? (
            <br key={`${si}-${ti}`} aria-hidden="true" />
          ) : (
            <Fragment key={`${si}-${ti}`}>
              <span className="w" aria-hidden="true">
                <span className={si % 2 ? 'a' : undefined}>{tok}</span>
              </span>{' '}
            </Fragment>
          ),
        ),
      )}
    </Tag>
  )
}
