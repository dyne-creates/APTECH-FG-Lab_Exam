import './App.css'

type ActivityProps = {
    activities: string[]
}
function ActivityList({ activities }: ActivityProps) {
    return (
        <>
            <p><span>Activities:</span></p>
            <ul>
                {activities.map((activity, index) => (
                    <li key={index}>{activity}</li>
                ))}
            </ul>
        </>
    )
}

export default ActivityList