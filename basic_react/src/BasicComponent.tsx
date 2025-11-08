import { Button } from "react-bootstrap"
import MyButton from "./components/ui/Button"

//parent component
function BasicComponent(){
    return <>
    <MyButton>
        simpan
    </MyButton>

    <MyButton>
        hapus
    </MyButton>

    <MyButton>
        ini button ku, mana button kamu
    </MyButton>

    <Button variant="warning"> Test Component Lagi</Button>

    <BasicComponent/>
    </>
}

export default BasicComponent