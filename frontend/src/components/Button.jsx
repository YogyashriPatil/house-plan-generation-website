export function Button({textValue}){
    return <div className="text-center">
        <button className="w-40 h-10 border-x-indigo-700 bg-violet-900 border-yellow-950 hover:w-50 hover:h-14 text-white rounded-2xl m-6 cursor-pointer transition-all">{textValue}</button>
    </div>
}