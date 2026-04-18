@php($faqs = [
    ['q' => 'faq.q1', 'a' => 'faq.a1'],
    ['q' => 'faq.q2', 'a' => 'faq.a2'],
    ['q' => 'faq.q3', 'a' => 'faq.a3'],
    ['q' => 'faq.q4', 'a' => 'faq.a4'],
    ['q' => 'faq.q5', 'a' => 'faq.a5'],
])

<section id="faq" class="py-20 bg-white">
    <div class="container mx-auto px-4 max-w-3xl">
        <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-slate-900">{{ __('faq.title') }}</h2>
        </div>

        <div class="space-y-4">
            @foreach($faqs as $faq)
                <div x-data="{ open: false }" class="border border-gray-200 rounded-xl overflow-hidden transition-all hover:border-orange-200">
                    <button type="button" @click="open = !open"
                            class="w-full flex justify-between items-center p-5 text-start bg-slate-50 hover:bg-slate-100 transition-colors">
                        <span class="font-bold text-slate-800">{{ __($faq['q']) }}</span>
                        <i data-lucide="chevron-down" class="transition-transform" :class="open ? 'rotate-180 text-orange-500' : 'text-gray-400'"></i>
                    </button>
                    <div x-show="open" x-cloak class="p-5 bg-white text-gray-600 leading-relaxed border-t border-gray-100 animate-fadeIn">
                        {{ __($faq['a']) }}
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>
