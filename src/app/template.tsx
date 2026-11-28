import { PropsWithChildren } from 'react'

export default function Template(props: PropsWithChildren) {
  return <div className='page-enter'>{props.children}</div>
}
