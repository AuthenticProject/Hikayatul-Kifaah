export function LoadingScreen() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#F8F8F8]" role="status" aria-label="Loading">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-2 border-[#006071] border-t-transparent rounded-full animate-spin" />
        <p className="font-serif text-[#006071] text-sm tracking-widest uppercase opacity-60">Loading</p>
      </div>
    </div>
  )
}
