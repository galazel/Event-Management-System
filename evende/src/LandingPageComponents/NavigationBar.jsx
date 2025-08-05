export default function NavigationBar()
{
    return(
        <div className="flex flex-row justify-around p-10">
            <div>
                <h1>Evende</h1>
            </div>
            <div>
                <ul className="flex flex-row gap-2">
                    <li><a href="">Home</a></li>
                    <li><a href="">About</a></li>
                    <li><a href="">Service</a></li>
                    <li><a href="">FAQs</a></li>
                    <li><a href="">Contact</a></li>
                </ul>
            </div>
            <div>
                <button>Login</button>
            </div>
        </div>
    )
}