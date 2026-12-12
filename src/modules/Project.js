export default function Project(props) {
    
    const { name, description, link, liveLink, imageLink, technologies, technologyLinks } = props;

    return (
        <div className="flex flex-col w-full mb-4 rounded-xl bg-slate-800 border-white border">

            <img src={imageLink} alt={name} className="w-full object-cover rounded-t-lg" />

            <div className="w-full">

                <div className="flex flex-wrap items-center justify-between pr-4">

                    <a href={link} target="_blank" rel="noopener noreferrer" className="flex items-center p-4 text-xl font-bold rounded-full hover:underline w-fit">
                        {name}
                        <i className="text-lg p-1 ml-1 text-base fa-brands fa-github" />
                    </a>

                    {liveLink && (
                        <a href={liveLink} target="_blank" rel="noopener noreferrer" className="flex items-center px-3 py-1 text-sm font-semibold border border-white/30 rounded-full hover:underline hover:border-white w-fit">
                            Live
                            <i className="ml-1 text-xs fa-solid fa-arrow-up-right-from-square" />
                        </a>
                    )}

                </div>

                <p className="px-4 max-w-full break-words">{description}</p>

                <div className="flex flex-wrap gap-2 p-4 mt-2">
                    {technologies.map((tech, index) => (
                        <a 
                            key={index} 
                            href={technologyLinks[index]} className="hover:underline px-2 py-1 text-black bg-slate-200 rounded-xl" target="_blank" rel="noopener noreferrer"
                        >
                            {tech}
                        </a>
                    ))}
                </div>

            </div>

        </div>
    )
}