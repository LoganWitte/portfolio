export default function Project(props) {
    
    const { name, description, link, imageLink, technologies, technologyLinks } = props;

    return (
        <div className="flex flex-col w-full mb-4 rounded-lg bg-slate-800 transition-shadow hover:shadow-lg hover:shadow-black/30">

            <img src={imageLink} alt={name} className="w-full object-cover rounded-t-lg" />

            <div className="w-full">

                <a href={link} className="flex items-center p-4 text-xl font-bold rounded-full hover:underline w-fit">
                    {name}
                    <i className="ml-1 text-sm fa-solid fa-arrow-up-right-from-square" />
                </a>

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