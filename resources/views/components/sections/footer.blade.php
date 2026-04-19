<footer class="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
    <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-4 gap-12 mb-12">

            <div class="md:col-span-1">
                <div class="flex items-center gap-2 font-bold text-2xl tracking-tighter mb-4">
                    <span class="text-white text-3xl">PROM</span>
                    <i data-lucide="arrow-up-right" class="text-orange-500 w-6 h-6" style="stroke-width:3"></i>
                </div>
                <p class="text-gray-400 text-sm leading-relaxed mb-6">{{ __('footer.about') }}</p>
                <div class="flex gap-4">
                    <a href="#" aria-label="LinkedIn" class="bg-white/10 p-2 rounded-full hover:bg-orange-500 transition-colors">
                        <i data-lucide="linkedin" class="w-5 h-5"></i>
                    </a>
                    <a href="#" aria-label="Instagram" class="bg-white/10 p-2 rounded-full hover:bg-orange-500 transition-colors">
                        <i data-lucide="instagram" class="w-5 h-5"></i>
                    </a>
                    <a href="https://wa.me/966531806395" target="_blank" rel="noopener" aria-label="WhatsApp"
                       class="bg-white/10 p-2 rounded-full text-green-400 hover:bg-green-500 hover:text-white transition-colors">
                        <x-whatsapp-icon class="w-5 h-5" />
                    </a>
                </div>
            </div>

            <div>
                <h4 class="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">{{ __('footer.links') }}</h4>
                <ul class="space-y-3 text-gray-400">
                    @foreach([
                        ['#', 'nav.home'],
                        ['#about', 'nav.about'],
                        ['#services', 'nav.services'],
                        ['#faq', 'nav.faq'],
                    ] as [$href, $key])
                        <li><a href="{{ $href }}" class="hover:text-orange-500 transition-colors">{{ __($key) }}</a></li>
                    @endforeach
                </ul>
            </div>

            <div>
                <h4 class="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">{{ __('footer.legal') }}</h4>
                <ul class="space-y-3 text-gray-400">
                    @foreach([
                        ['#', 'footer.privacy'],
                        ['#', 'footer.terms'],
                        ['#register', 'footer.consult'],
                    ] as [$href, $key])
                        <li><a href="{{ $href }}" class="hover:text-orange-500 transition-colors">{{ __($key) }}</a></li>
                    @endforeach
                </ul>
            </div>

            <div>
                <h4 class="font-bold text-lg mb-6 border-b border-gray-700 pb-2 inline-block">{{ __('footer.contact') }}</h4>
                <ul class="space-y-4 text-gray-400">
                    <li class="flex gap-3">
                        <span class="text-orange-500 font-bold">{{ __('footer.phone') }}</span>
                        <a href="tel:+966531806395" dir="ltr" class="hover:text-orange-400 transition-colors">+966 53 180 6395</a>
                    </li>
                    <li class="flex gap-3">
                        <span class="text-orange-500 font-bold">{{ __('footer.email') }}</span>
                        <a href="mailto:info@prom.sa" class="hover:text-orange-400 transition-colors">info@prom.sa</a>
                    </li>
                    <li class="flex gap-3">
                        <span class="text-orange-500 font-bold">{{ __('footer.address') }}</span>
                        <span>{{ __('footer.addressText') }}</span>
                    </li>
                </ul>
            </div>
        </div>

        <div class="border-t border-slate-800 pt-8 text-center text-gray-500 text-sm">
            {{ __('footer.copy') }}
        </div>
    </div>
</footer>
