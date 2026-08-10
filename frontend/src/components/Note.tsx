function Note({ title, date, }: {title : string, date : Date}) {

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h2 className="text-xl font-semibold">{title}</h2>
      <text className="mt-2 text-sm text-gray-500">Created on: {date.toLocaleDateString(undefined, {timeZone: "UTC"})}</text>
    </div>
  )
}

export default Note
