'use client'

import { useSession, signOut } from 'next-auth/react'

export default function AdminDashboard() {
    const { data: session } = useSession()

    return (
        <div className="min-h-screen bg-slate-900 text-white p-8 dir-rtl">
            <header className="flex justify-between items-center pb-6 border-b border-slate-800 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-red-500">🛡️ داشبورد ادمین (مدیریت کل)</h1>
                    <p className="text-sm text-slate-400 mt-1">
                        خوش آمدید، {session?.user?.name || 'مدیر سیستم'}
                    </p>
                </div>
                <button
                    onClick={() => signOut({ callbackUrl: '/sign-in' })}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-xl transition-colors"
                >
                    خروج از حساب
                </button>
            </header>

            <main className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-gray-400 text-sm font-medium">کل کاربران</h3>
                    <p className="text-3xl font-bold mt-2 text-white">۱۲۸ نفر</p>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-gray-400 text-sm font-medium">تعداد مربیان</h3>
                    <p className="text-3xl font-bold mt-2 text-indigo-400">۱۲ مربی</p>
                </div>
                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-gray-400 text-sm font-medium">اعضای فعال</h3>
                    <p className="text-3xl font-bold mt-2 text-emerald-400">۱۱۶ عضو</p>
                </div>
            </main>
        </div>
    )
}