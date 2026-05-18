interface HeaderProps {
  level: number
  hardness: string
}

export default function Header({ level, hardness }: HeaderProps) {
  return (
    <header className="pt-6 pb-3 px-4 text-center">
      <h1 className="text-2xl font-bold tracking-tight text-zip-600">ZipPath</h1>
      <p className="text-gray-600 text-sm mt-2 font-medium">
        Level {level}
        <span className="text-gray-400 font-normal"> · </span>
        <span className="text-zip-500">{hardness}</span>
      </p>
    </header>
  )
}
