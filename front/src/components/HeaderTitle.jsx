

const HeaderTitle = ({title, miniTitle}) => {
  return (
       <div className="w-full flex flex-col justify-start items-start text-left">
        <div className="w-sm">
          <span className="text-sm font-bold text-gray-500">{miniTitle}</span>
          <h2 className="text-4xl font-extrabold text-indigo-600 uppercase">
            {title}
          </h2>
        </div>
      </div>
  )
}

export default HeaderTitle