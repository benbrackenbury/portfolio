export default function GitHubBanner() {
  return (
    <footer className='mx-auto mt-24 max-w-6xl border-t border-foreground/15 px-6 pt-6 pb-12 font-mono text-xs tracking-widest text-muted uppercase'>
      © {new Date().getFullYear()} Ben Brackenbury
    </footer>
  )
}
