import IconNavBar from "./iconNavBar";

export default function NavBar(){
    return (
        <ul className="flex gap-4 items-center">
            <IconNavBar label="Home"/>
            <IconNavBar label="Projetos"/>
            <IconNavBar label="Stacks"/>
            <IconNavBar label="Sobre"/>
        </ul>
    )
}