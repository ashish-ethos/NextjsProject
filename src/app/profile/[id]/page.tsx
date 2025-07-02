export default function UserProfile({params}: any) { 
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <div className="flex gap-4 items-center justify-center mb-4">
                <p className="text-gray-600">Profile page</p>
            {/* <h1 className="text-gray-500 p-2 rounded-lg border-none bg-orange-400" >{params.id}</h1> */}
            </div>
            <hr />
            <p className="text-gray-700">This is the profile page.</p>
            <hr />
            <p className="text-gray-500">You can add user-specific information here.</p>
        </div>
    );
}