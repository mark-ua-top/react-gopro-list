import { goproDataList } from "../../data/goproData"
import { GoproItem } from "../GoproItem/GoproItem"

export const GoproList = () => {
    return <ul>
        {goproDataList.map((goproInfo) => {
            return <GoproItem info={goproInfo} test={5} />
        })}
    </ul>
}