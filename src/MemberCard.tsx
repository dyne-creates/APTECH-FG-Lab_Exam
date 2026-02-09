import './App.css'
import ActivityList from './ActivityList'
type MemberProps = {
    name: string;
    course: string;
    status: string;
    email: string;
    phone: string;
    activities: string[];
}
function MemberCard({ name, course, status, email, phone, activities }: MemberProps) {
    return (
        <>
            <div className="card">
                <h1 className="title">{name}</h1>
                <div className="info">
                    <p><span>Course:</span> {course}</p>
                    <p><span>Status:</span> {status}</p>
                </div>

                <div className="contact">
                    <p><span>Email:</span> {email}</p>
                    <p><span>Phone:</span> {phone}</p>
                </div>
                
                <ActivityList activities={activities}/>
            </div>
        </>
    )
}

export default MemberCard