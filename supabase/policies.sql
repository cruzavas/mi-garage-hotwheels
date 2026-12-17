-- Políticas de seguridad (Row Level Security) para Mi Garage Hot Wheels.
-- Ejecuta este script en Supabase → SQL Editor.
--
-- ANTES de ejecutarlo:
--   1. Authentication → Users → "Add user" → crea tu usuario con correo y contraseña.
--   2. Copia el UUID de ese usuario.
--   3. Reemplaza las 4 apariciones de TU-USER-UUID de abajo por ese UUID.
--   4. Desactiva los registros nuevos (Authentication → Sign In / Providers →
--      "Allow new users to sign up" desactivado), para que nadie más pueda crear cuenta.
--
-- Resultado: cualquiera puede LEER la colección; solo tu usuario puede modificarla.

alter table public.autos enable row level security;
alter table public.collections enable row level security;

-- Si ya tenías políticas que permiten escribir al rol anónimo, elimínalas en
-- Authentication → Policies (o con "drop policy"), porque las políticas se suman.

-- Lectura pública
drop policy if exists "lectura publica autos" on public.autos;
create policy "lectura publica autos"
  on public.autos for select to anon, authenticated using (true);

drop policy if exists "lectura publica collections" on public.collections;
create policy "lectura publica collections"
  on public.collections for select to anon, authenticated using (true);

-- Escritura solo para el dueño
drop policy if exists "dueno escribe autos" on public.autos;
create policy "dueno escribe autos"
  on public.autos for all to authenticated
  using (auth.uid() = 'TU-USER-UUID'::uuid)
  with check (auth.uid() = 'TU-USER-UUID'::uuid);

drop policy if exists "dueno escribe collections" on public.collections;
create policy "dueno escribe collections"
  on public.collections for all to authenticated
  using (auth.uid() = 'TU-USER-UUID'::uuid)
  with check (auth.uid() = 'TU-USER-UUID'::uuid);
