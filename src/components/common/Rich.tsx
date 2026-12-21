import { Fragment } from 'react'

// Renders "\n" as <br/> and "*word*" as <em>.
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split('\n').map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(\*[^*]+\*)/g).map((p, j) => (p.startsWith('*') ? <em key={j}>{p.slice(1, -1)}</em> : <Fragment key={j}>{p}</Fragment>))}
        </Fragment>
      ))}
    </>
  )
}
