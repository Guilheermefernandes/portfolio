type Props = {
    label: string
}

export default function IconNavBar({label}: Props){
    return (
        <li className="px-8 py-2 rounded-default-radius bg-red-600 rounded-default">{label}</li>
    )
}