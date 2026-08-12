'use client'

import React from 'react'
import {
  HiOutlineUserGroup as UserGroupIcon,
  HiOutlineCurrencyDollar as DollarIcon,
  HiOutlineCheckCircle as CheckIcon,
  HiOutlineExclamationCircle as AlertIcon,
  HiOutlineAcademicCap as AcademicIcon,
  HiOutlineCash as CashIcon,
  HiOutlineArrowUp as ArrowUpIcon,
} from 'react-icons/hi'

export default function AdminDashboardPage() {
  // داده‌های نمونه برای خلاصه وضعیت ماه جاری
  const stats = {
    totalRevenue: '۱۲۵,۴۰۰,۰۰۰ تومان',
    debtorsCount: 12,
    debtorsAmount: '۱۸,۵۰۰,۰۰۰ تومان',
    paidCount: 48,
    activeClassesCount: 8,
    trainersSalary: '۳۵,۰۰۰,۰۰۰ تومان',
  }

  // لیست نمونه بدهکاران
  const debtorsList = [
    { id: 1, name: 'علی محمدی', course: 'بدنسازی سانس عصر', amount: '۱,۵۰۰,۰۰۰ تومان', daysOverdue: 5 },
    { id: 2, name: 'رضا حسینی', course: 'کروس‌فیت پیشرفته', amount: '۲,۰۰۰,۰۰۰ تومان', daysOverdue: 8 },
    { id: 3, name: 'محمد امینی', course: 'فیتنس عمومی', amount: '۱,۲۰۰,۰۰۰ تومان', daysOverdue: 12 },
  ]

  // لیست نمونه آخرین پرداخت‌ها
  const recentPayments = [
    { id: 1, name: 'سارا رضایی', course: 'یوگا بانوان', date: 'امروز - ۱۴:۲۰', amount: '۱,۸۰۰,۰۰۰ تومان', status: 'موفق' },
    { id: 2, name: 'امیر اکبری', course: 'بدنسازی صبح', date: 'دیروز - ۱۸:۴۵', amount: '۱,۵۰۰,۰۰۰ تومان', status: 'موفق' },
  ]

  return (
    // حذف font-sans برای ارث‌بری کامل فونت اصلی قالب Eyris
    <div className="p-4 md:p-8 border-none bg-transparent">
      {/* هدر صفحه */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#1D3557]">
            داشبورد مدیریت باشگاه
          </h1>
          <p className="mt-1 text-sm text-[#457B9D]">
            خلاصه وضعیت مالی و عملکرد باشگاه در ماه جاری
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#A8DADC]/30 px-4 py-2 rounded-xl border border-[#A8DADC] text-[#1D3557] text-xs font-semibold w-fit">
          <span>ماه جاری: مرداد ۱۴۰۵</span>
        </div>
      </div>

      {/* ۱. کارت‌های آمار کلیدی (KPI Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        
        {/* کارت ۱: کل ورودی ماه */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#A8DADC]/40 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#457B9D]">کل ورودی ماه</span>
            <div className="w-10 h-10 bg-[#A8DADC]/40 text-[#1D3557] rounded-xl flex items-center justify-center">
              <DollarIcon className="w-6 h-6" />
            </div>
          </div>
          <div>
            <div className="text-lg font-black text-[#1D3557]">{stats.totalRevenue}</div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-medium mt-1">
              <ArrowUpIcon className="w-3 h-3" />
              <span>۱۲٪ رشد نسبت به ماه قبل</span>
            </div>
          </div>
        </div>

        {/* کارت ۲: بدهکاران */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#E63946]/30 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#E63946]">بدهکاران شهریه</span>
            <div className="w-10 h-10 bg-[#E63946]/10 text-[#E63946] rounded-xl flex items-center justify-center">
              <AlertIcon className="w-6 h-6" />
            </div>
          </div>
          <div>
            <div className="text-lg font-black text-[#E63946]">{stats.debtorsCount} نفر</div>
            <div className="text-[11px] text-[#457B9D] font-medium mt-1">
              مجموع: {stats.debtorsAmount}
            </div>
          </div>
        </div>

        {/* کارت ۳: پرداخت‌های تسویه شده */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#A8DADC]/40 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#457B9D]">تسویه‌شده‌ها</span>
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <CheckIcon className="w-6 h-6" />
            </div>
          </div>
          <div>
            <div className="text-lg font-black text-[#1D3557]">{stats.paidCount} نفر</div>
            <div className="text-[11px] text-emerald-600 font-medium mt-1">
              شهریه ماه تسویه شد
            </div>
          </div>
        </div>

        {/* کارت ۴: کل کلاس‌های فعال */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#A8DADC]/40 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#457B9D]">کلاس‌های فعال</span>
            <div className="w-10 h-10 bg-[#1D3557]/10 text-[#1D3557] rounded-xl flex items-center justify-center">
              <AcademicIcon className="w-6 h-6" />
            </div>
          </div>
          <div>
            <div className="text-lg font-black text-[#1D3557]">{stats.activeClassesCount} کلاس</div>
            <div className="text-[11px] text-[#457B9D] font-medium mt-1">
              در سانس‌های عمومی و خصوصی
            </div>
          </div>
        </div>

        {/* کارت ۵: حقوق مربیان */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#A8DADC]/40 flex flex-col justify-between sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#457B9D]">حقوق مربیان ماه</span>
            <div className="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center">
              <CashIcon className="w-6 h-6" />
            </div>
          </div>
          <div>
            <div className="text-lg font-black text-[#1D3557]">{stats.trainersSalary}</div>
            <div className="text-[11px] text-amber-600 font-medium mt-1">
              بر اساس درصد و حق‌الزحمه
            </div>
          </div>
        </div>

      </div>

      {/* ۲. بخش جداول و جزئیات */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* جدول/لیست بدهکاران */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#A8DADC]/40">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#1D3557] flex items-center gap-2">
              <AlertIcon className="w-5 h-5 text-[#E63946]" />
              لیست افراد بدهکار
            </h2>
            <button className="text-xs font-semibold text-[#457B9D] hover:text-[#1D3557]">
              مشاهده همه
            </button>
          </div>

          <div className="space-y-3">
            {debtorsList.map((debtor) => (
              <div 
                key={debtor.id}
                className="flex items-center justify-between p-3.5 bg-[#F1FAEE]/60 rounded-xl border border-[#A8DADC]/30"
              >
                <div>
                  <div className="text-sm font-bold text-[#1D3557]">{debtor.name}</div>
                  <div className="text-xs text-[#457B9D] mt-0.5">{debtor.course}</div>
                </div>
                <div className="text-left">
                  <div className="text-sm font-black text-[#E63946]">{debtor.amount}</div>
                  <div className="text-[10px] text-rose-500 font-medium mt-0.5">
                    {debtor.daysOverdue} روز تأخیر
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* جدول/لیست آخرین پرداخت‌ها */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#A8DADC]/40">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#1D3557] flex items-center gap-2">
              <CheckIcon className="w-5 h-5 text-emerald-600" />
              آخرین ثبت‌نام‌ها و پرداخت‌ها
            </h2>
            <button className="text-xs font-semibold text-[#457B9D] hover:text-[#1D3557]">
              مشاهده همه
            </button>
          </div>

          <div className="space-y-3">
            {recentPayments.map((payment) => (
              <div 
                key={payment.id}
                className="flex items-center justify-between p-3.5 bg-[#F1FAEE]/60 rounded-xl border border-[#A8DADC]/30"
              >
                <div>
                  <div className="text-sm font-bold text-[#1D3557]">{payment.name}</div>
                  <div className="text-xs text-[#457B9D] mt-0.5">{payment.course} • {payment.date}</div>
                </div>
                <div className="text-left">
                  <div className="text-sm font-black text-emerald-600">{payment.amount}</div>
                  <span className="inline-block px-2 py-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-100 rounded-md mt-0.5">
                    {payment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}