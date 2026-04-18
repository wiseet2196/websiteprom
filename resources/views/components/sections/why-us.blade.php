@php($saudi = [
    ['icon' => 'trending-up', 'title' => 'whyus.saudi.p1.title', 'desc' => 'whyus.saudi.p1.desc'],
    ['icon' => 'globe',       'title' => 'whyus.saudi.p2.title', 'desc' => 'whyus.saudi.p2.desc'],
    ['icon' => 'shield-check','title' => 'whyus.saudi.p3.title', 'desc' => 'whyus.saudi.p3.desc'],
])
@php($prom = [
    ['icon' => 'briefcase',        'title' => 'whyus.prom.p1.title', 'desc' => 'whyus.prom.p1.desc'],
    ['icon' => 'users',            'title' => 'whyus.prom.p2.title', 'desc' => 'whyus.prom.p2.desc'],
    ['icon' => 'layout-dashboard', 'title' => 'whyus.prom.p3.title', 'desc' => 'whyus.prom.p3.desc'],
])

<section id="about" class="py-20 bg-white">
    <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 lg:gap-20">

            <div class="space-y-8">
                <h2 class="text-3xl font-bold text-slate-900 border-s-4 border-orange-500 ps-4">
                    {{ __('whyus.saudi.title') }}
                </h2>
                <div class="space-y-6">
                    @foreach($saudi as $item)
                        <x-feature-item :icon="$item['icon']" :title="__($item['title'])" :description="__($item['desc'])" variant="light" />
                    @endforeach
                </div>
            </div>

            <div class="space-y-8 bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h2 class="text-3xl font-bold text-slate-900 border-s-4 border-slate-900 ps-4">
                    {{ __('whyus.prom.title') }}
                </h2>
                <div class="space-y-6">
                    @foreach($prom as $item)
                        <x-feature-item :icon="$item['icon']" :title="__($item['title'])" :description="__($item['desc'])" variant="dark" />
                    @endforeach
                </div>
            </div>

        </div>
    </div>
</section>
