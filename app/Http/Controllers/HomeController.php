<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class HomeController extends Controller
{
    public function index(): View
    {
        return view('home');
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

        // TODO: persist or notify. For now flash success.
        return back()->with('registration_success', true)->withInput($data);
    }
}
