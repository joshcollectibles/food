from abc import ABC, abstractmethod


class PropertyProvider(ABC):
    demo_mode: bool = False

    @abstractmethod
    async def lookup(self, address: str) -> dict: ...

    @abstractmethod
    async def get_facts(self, place_id: str) -> dict: ...

    @abstractmethod
    async def get_comps(self, lat: float, lng: float, beds: float | None, baths: float | None, sqft: int | None) -> dict: ...

    @abstractmethod
    async def get_rent(self, address: str) -> dict: ...

    @abstractmethod
    async def get_neighborhood(self, lat: float, lng: float) -> dict: ...
