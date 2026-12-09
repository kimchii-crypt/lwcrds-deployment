<?php

namespace App\Services;

use App\Models\Company;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class CompanyService
{
    public function getPaginatedCompanies(): LengthAwarePaginator
    {
        return Company::withCount(['sentShipments', 'receivedShipments'])
            ->orderBy('company_name')
            ->paginate(10);
    }

    public function getCompanyWithShipmentCounts(Company $company): Company
    {
        return $company->loadCount(['sentShipments', 'receivedShipments']);
    }

    public function create(array $data): Company
    {
        return DB::transaction(function () use ($data) {
            return Company::create($data);
        });
    }

    public function update(Company $company, array $data): Company
    {
        return DB::transaction(function () use ($company, $data) {
            $company->update($data);

            return $company->refresh();
        });
    }

    public function delete(Company $company): bool
    {
        return DB::transaction(function () use ($company) {
            if (
                $company->sentShipments()->exists() ||
                $company->receivedShipments()->exists()
            ) {
                throw ValidationException::withMessages([
                    'company' => 'This company cannot be deleted because it has shipment records.',
                ]);
            }

            return $company->delete();
        });
    }
}