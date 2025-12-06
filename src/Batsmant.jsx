import { use, useState } from "react"

export default function Batsment() {
    const [runs, setRuns] = useState(0)

    const [sexes, setSexes] = useState(0)

    const [fours, setFour] = useState(0)
    const [singles, steSingles] = useState(0)
    const [Doubles, setDouble] = useState(0)

    const handleSingle = () => {
        setRuns(runs + 1)
        const updatedSingles = singles + 1
        steSingles(updatedSingles)
    }
    const handleDouble = () => {
        setRuns(runs + 2)
        const updatedDoubles = Doubles + 1
        setDouble(updatedDoubles)
    }

    const handleFour = () => {
        setRuns(runs + 4)
        const updatedFours = fours + 1
        setFour(updatedFours)
    }
    const handleSix = () => {
        const updatedRuns = runs + 6
        const updatedsixes = sexes + 1
        setSexes(updatedsixes)
        setRuns(updatedRuns)
    }

  return (
    <div>
        <h3>Player: Bangladshi </h3>
        <p><small>Six:{sexes}</small></p>
        <p><small>Double{Doubles}</small></p>
        <p><small>Four:{fours}</small></p>
        <p><small>single:{singles}</small></p>
        {
            runs > 50 && <h2>You Scori: 50</h2>
        }
        <h1>Score: {runs}</h1>
        <button onClick={handleSingle}>single</button>
        <button onClick={handleDouble}>Double</button>
        <button onClick={handleFour}>Four</button>
        <button onClick={handleSix}>Six</button>
    </div>
  )
}