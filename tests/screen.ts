import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

export const markup = renderToStaticMarkup

/** Visible copy with tags removed, so assertions do not depend on the element structure. */
export const text = (element: ReactElement) => renderToStaticMarkup(element)
  .replace(/<[^>]+>/g, ' ').replaceAll('&#x27;', "'").replace(/\s+/g, ' ')

export const disabled = (html: string, label: string) =>
  [...html.matchAll(/<button([^>]*)>(.*?)<\/button>/g)]
    .some(([, attributes, body]) => attributes!.includes('disabled=""') && body!.replace(/<[^>]+>/g, '').includes(label))

export const noop = () => {}
