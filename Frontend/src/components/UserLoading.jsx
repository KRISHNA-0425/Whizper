import React from 'react'

const UserLoading = () => {
    return (
        <div className="space-y-3">
            {[1, 2, 3].map((item) => (
                <div
                    key={item}
                    className="bg-slate-800/40 p-3 rounded-lg animate-pulse flex items-center gap-3"
                >
                    {/* Avatar Placeholder */}
                    <div className="w-12 h-12 bg-slate-700 rounded-full flex-shrink-0" />

                    {/* Text Placeholder */}
                    <div className="flex-1 space-y-2">
                        <div className="h-4 bg-slate-700 rounded w-3/4" />
                        <div className="h-3 bg-slate-700 rounded w-1/2" />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default UserLoading
