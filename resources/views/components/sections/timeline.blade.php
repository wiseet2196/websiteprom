@php($steps = [
    ['id' => 1, 'title' => 'timeline.s1.title', 'desc' => 'timeline.s1.desc'],
    ['id' => 2, 'title' => 'timeline.s2.title', 'desc' => 'timeline.s2.desc'],
    ['id' => 3, 'title' => 'timeline.s3.title', 'desc' => 'timeline.s3.desc'],
    ['id' => 4, 'title' => 'timeline.s4.title', 'desc' => 'timeline.s4.desc'],
    ['id' => 5, 'title' => 'timeline.s5.title', 'desc' => 'timeline.s5.desc'],
])

<section id="timeline" class="py-20 bg-slate-900 text-white">
    <div class="container mx-auto px-4">
        <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold mb-4">{{ __('timeline.title') }}</h2>
            <p class="text-gray-400">{{ __('timeline.subtitle') }}</p>
        </div>

        <div class="relative max-w-4xl mx-auto">
            <div class="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-slate-700 hidden md:block rounded-full"></div>

            <div class="space-y-12">
                @foreach($steps as $i => $step)
                    @php($reverse = $i % 2 !== 0)
                    <div class="flex flex-col md:flex-row items-center gap-8 {{ $reverse ? 'md:flex-row-reverse' : '' }}">
                        <div class="flex-1 text-center md:text-start md:px-12">
                            <h3 class="text-xl font-bold text-orange-500 mb-2">{{ __($step['title']) }}</h3>
                            <p class="text-gray-300 leading-relaxed">{{ __($step['desc']) }}</p>
                        </div>

                        <div class="relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-full bg-orange-600 border-4 border-slate-800 flex items-center justify-center text-xl md:text-2xl font-bold shadow-[0_0_15px_rgba(234,88,12,0.5)] shrink-0">
                            {{ $step['id'] }}
                        </div>

                        <div class="flex-1 hidden md:block"></div>
                    </div>
                @endforeach
            </div>
        </div>
    </div>
</section>
