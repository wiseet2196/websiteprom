@extends('layouts.app')

@section('title', __('form.success.title') . ' | ' . __('footer.copy'))

@section('content')
    <x-sections.header />

    <main class="flex-1 flex items-center justify-center py-20 bg-gradient-to-br from-slate-50 to-slate-100">
        <div class="container mx-auto px-4 max-w-2xl">
            <div class="bg-white rounded-3xl p-8 md:p-12 shadow-xl text-center">
                <div class="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <i data-lucide="check-circle" class="w-12 h-12"></i>
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{{ __('form.success.title') }}</h1>
                <p class="text-gray-600 text-lg leading-relaxed mb-10">{{ __('form.success.desc') }}</p>

                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="{{ route('home') }}"
                       class="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center justify-center gap-2">
                        <i data-lucide="arrow-right" class="w-5 h-5 rtl:rotate-180"></i>
                        {{ __('thanks.back_home') }}
                    </a>
                    <a href="https://wa.me/966531806395" target="_blank" rel="noopener"
                       class="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center justify-center gap-2">
                        <x-whatsapp-icon class="w-5 h-5" />
                        {{ __('thanks.whatsapp_cta') }}
                    </a>
                </div>
            </div>
        </div>
    </main>

    <x-sections.footer />
@endsection
