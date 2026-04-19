<section class="relative bg-slate-900 text-white pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div class="absolute inset-0 z-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
             alt="Saudi Business Skyline" class="w-full h-full object-cover">
    </div>

    <div class="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
            <span class="block pb-4 md:pb-6 leading-[1.7]">{{ __('hero.title') }}</span>
            <span class="block text-orange-500 leading-[1.7]">{{ __('hero.titleHighlight') }}</span>
        </h1>

        <p class="text-lg md:text-xl text-gray-300 max-w-3xl mb-10 leading-relaxed">
            {{ __('hero.description') }}
        </p>

        <div class="flex flex-col md:flex-row gap-4 md:gap-8 mb-10 text-sm md:text-base font-medium">
            @foreach(['hero.trust1', 'hero.trust2', 'hero.trust3'] as $key)
                <div class="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                    <i data-lucide="check-circle-2" class="text-orange-500 w-5 h-5"></i>
                    <span>{{ __($key) }}</span>
                </div>
            @endforeach
        </div>

        <div class="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a href="#register"
               class="bg-orange-600 hover:bg-orange-700 text-white text-lg font-bold py-4 px-10 rounded-xl transition-all shadow-[0_0_20px_rgba(249,115,22,0.5)] text-center">
                {{ __('hero.ctaPrimary') }}
            </a>
            <a href="https://wa.me/966531806395" target="_blank" rel="noopener"
               class="bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 text-white text-lg font-bold py-4 px-10 rounded-xl transition-all flex items-center justify-center gap-2 group">
                <x-whatsapp-icon class="w-6 h-6 text-green-400 group-hover:text-green-600 transition-colors" />
                {{ __('hero.ctaSecondary') }}
            </a>
        </div>
    </div>
</section>
