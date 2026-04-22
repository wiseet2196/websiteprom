@php($locale = app()->getLocale())
@php($onHome = request()->routeIs('home'))
@php($anchor = fn ($frag) => $onHome ? "#{$frag}" : route('home')."#{$frag}")
@php($navLinks = [
    ['name' => __('nav.home'), 'href' => route('home')],
    ['name' => __('nav.about'), 'href' => $anchor('about')],
    ['name' => __('nav.services'), 'href' => $anchor('services')],
    ['name' => __('nav.timeline'), 'href' => $anchor('timeline')],
    ['name' => __('nav.faq'), 'href' => $anchor('faq')],
])
@php($otherLocale = $locale === 'ar' ? 'en' : 'ar')
@php($shortLabel = $locale === 'ar' ? 'EN' : 'عربي')

<header class="absolute top-0 left-0 w-full z-50" x-data="{ open: false }">
    <nav class="bg-transparent py-6">
        <div class="container mx-auto px-4 flex justify-between items-center gap-4">

            <div class="flex items-center gap-2 font-bold text-2xl tracking-tighter shrink-0">
                <span class="text-white text-3xl lg:text-4xl">PROM</span>
                <i data-lucide="arrow-up-right" class="text-orange-500 w-7 h-7 lg:w-8 lg:h-8" style="stroke-width:3"></i>
            </div>

            <div class="hidden lg:flex items-center gap-6 text-[15px]">
                @foreach($navLinks as $link)
                    <a href="{{ $link['href'] }}" class="text-white/90 hover:text-orange-400 font-semibold transition-colors whitespace-nowrap">{{ $link['name'] }}</a>
                @endforeach
            </div>

            <div class="hidden lg:flex items-center gap-3 shrink-0">
                <a href="{{ route('lang.switch', $otherLocale) }}"
                   class="flex items-center gap-1.5 text-white hover:text-orange-400 transition-colors font-semibold">
                    <i data-lucide="globe" class="w-5 h-5"></i>
                    <span>{{ __('nav.lang') }}</span>
                </a>
                <a href="{{ $anchor('register') }}" class="bg-white text-slate-900 px-5 py-2.5 rounded-lg font-bold hover:bg-orange-50 transition-colors shadow-lg whitespace-nowrap">
                    {{ __('nav.register') }}
                </a>
            </div>

            <div class="lg:hidden flex items-center gap-4">
                <a href="{{ route('lang.switch', $otherLocale) }}" class="text-white flex items-center gap-1 font-semibold">
                    <i data-lucide="globe" class="w-5 h-5"></i>
                    <span class="text-sm">{{ $shortLabel }}</span>
                </a>
                <button type="button" class="text-white" @click="open = !open" :aria-expanded="open">
                    <i data-lucide="menu" class="w-7 h-7" x-show="!open"></i>
                    <i data-lucide="x" class="w-7 h-7" x-show="open" x-cloak></i>
                </button>
            </div>
        </div>

        <div class="lg:hidden bg-white border-t mt-4 p-4 flex-col gap-4 shadow-xl mx-4 rounded-xl"
             :class="open ? 'flex' : 'hidden'">
            @foreach($navLinks as $link)
                <a href="{{ $link['href'] }}" @click="open = false"
                   class="text-slate-800 font-semibold py-2 border-b border-gray-100">{{ $link['name'] }}</a>
            @endforeach
            <a href="{{ $anchor('register') }}" @click="open = false"
               class="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold text-center mt-2">
                {{ __('nav.register') }}
            </a>
        </div>
    </nav>
</header>
