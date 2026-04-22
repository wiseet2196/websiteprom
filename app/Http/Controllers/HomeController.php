<?php

namespace App\Http\Controllers;

use App\Jobs\ProcessRegistration;
use App\Models\Registration;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class HomeController extends Controller
{
    public function index(): View
    {
        return view('home');
    }

    public function thanks(): View
    {
        return view('thanks');
    }

    public function switchLanguage(string $locale): RedirectResponse
    {
        if (in_array($locale, ['ar', 'en'], true)) {
            session(['locale' => $locale]);
        }

        return back();
    }

    public function storeRegistration(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'mobile' => 'required|string|max:40',
            'email' => 'required|email|max:255',
            'country' => 'required|string|max:120',
            'company_name' => 'nullable|string|max:255',
            'activity' => 'nullable|string|max:60',
            'services' => 'nullable|array',
            'services.*' => 'string|in:est,pr,hr,other',
            'has_foreign_company' => 'nullable|in:yes,no',
            'hq_country' => 'nullable|string|max:120',
            'legal_entity' => 'nullable|string|max:120',
            'audited_financials' => 'nullable|in:yes,no',
            'notes' => 'nullable|string|max:4000',
        ]);

        $registration = Registration::create([
            'name' => $data['name'],
            'mobile' => $data['mobile'],
            'email' => $data['email'],
            'country' => $data['country'],
            'company_name' => $data['company_name'] ?? null,
            'activity' => $data['activity'] ?? null,
            'services' => implode(',', $data['services'] ?? []),
            'has_foreign_company' => $data['has_foreign_company'] ?? null,
            'hq_country' => $data['hq_country'] ?? null,
            'legal_entity' => $data['legal_entity'] ?? null,
            'audited_financials' => $data['audited_financials'] ?? null,
            'notes' => $data['notes'] ?? null,
        ]);

        ProcessRegistration::dispatch($registration->id);

        return redirect()->route('registration.thanks');
    }
}
