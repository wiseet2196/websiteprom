@php($dir = app()->getLocale() === 'ar' ? 'rtl' : 'ltr')
@php($arrow = $dir === 'rtl' ? '←' : '→')
@php($services = [
    ['icon' => 'building-2', 'title' => 'services.c1.title', 'desc' => 'services.c1.desc', 'cta' => 'services.c1.cta'],
    ['icon' => 'megaphone',  'title' => 'services.c2.title', 'desc' => 'services.c2.desc', 'cta' => 'services.c2.cta'],
    ['icon' => 'users',      'title' => 'services.c3.title', 'desc' => 'services.c3.desc', 'cta' => 'services.c3.cta'],
    ['icon' => 'landmark',   'title' => 'services.c4.title', 'desc' => 'services.c4.desc', 'cta' => 'services.c4.cta'],
])

<section id="services" class="py-20 bg-slate-50">
    <div class="container mx-auto px-4">
        <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{{ __('services.title') }}</h2>
            <div class="w-24 h-1 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            @foreach($services as $service)
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group border border-slate-100 flex flex-col">
                    <div class="bg-orange-100 text-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        <i data-lucide="{{ $service['icon'] }}" class="w-10 h-10"></i>
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 mb-4">{{ __($service['title']) }}</h3>
                    <p class="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">{{ __($service['desc']) }}</p>
                    <a href="#register" class="text-orange-600 font-bold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                        {{ __($service['cta']) }} <span aria-hidden="true">{{ $arrow }}</span>
                    </a>
                </div>
            @endforeach
        </div>
    </div>
</section>
