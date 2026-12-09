<?php

namespace App\Services;

use App\Models\CargoCategory;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\DB;

class CargoCategoryService
{
    public function getPaginatedCategories(): LengthAwarePaginator
    {
        return CargoCategory::query()
            ->withCount('shipments')
            ->orderBy('category_name')
            ->paginate(10);
    }

    public function getCategoryWithShipmentCount(
        CargoCategory $category
    ): CargoCategory {
        return $category->loadCount('shipments');
    }

    public function create(array $data): CargoCategory
    {
        return DB::transaction(function () use ($data) {
            return CargoCategory::create($data);
        });
    }

    public function update(
        CargoCategory $category,
        array $data
    ): CargoCategory {
        return DB::transaction(function () use ($category, $data) {
            $category->update($data);

            return $category->refresh();
        });
    }

    public function delete(CargoCategory $category): bool
    {
        return DB::transaction(function () use ($category) {
            $category = CargoCategory::whereKey($category->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($category->shipments()->exists()) {
                return false;
            }

            return $category->delete();
        });
    }
}
