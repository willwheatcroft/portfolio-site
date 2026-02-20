import Image from 'next/image';

interface ProjectProps {
    title: string;
    image: string | any;
}

export default function Project(props: ProjectProps) {
    return (
        <div className="border-2 border-white rounded-md p-4 h-48 w-md">
            <h3>{props.title}</h3>
            <div className="relative w-full aspect-video">
                <Image 
                    src={props.image} 
                    alt={props.title}
                    fill
                    className="object-contain"
                />
            </div>
        </div>
    )
}