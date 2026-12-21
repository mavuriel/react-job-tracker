import { InputGroup } from '@src/shared/form/components/InputGroup'
import type { SubmitEvent } from 'react'

export const JobForm = () => {
  //? deberia ser un modal y que solo actualice la lista?
  const handleAddJob = (e: SubmitEvent<HTMLFormElement>) => {
    const formData = new FormData(e.target)

    // supabase insert

    // toast
  }

  return (
    <div>
      <form
        method="post"
        onSubmit={handleAddJob}
      >
        <InputGroup
          id="company"
          label="Compañia"
          placeholder="Accenture"
        />

        <InputGroup
          id="position"
          label="Posicion/Vacante"
          placeholder="Desarrollador ... | Tecnico ..."
        />

        <InputGroup
          id="offer_url"
          label="URL de la vacante"
          type="url"
          placeholder="linkedin.com/... | facebook.com/..."
        />

        <InputGroup
          id="cv_name"
          label="Nombre del CV"
          placeholder="CV-backend.pdf | CV-generado.docx"
        />

        <InputGroup
          id="cv_url"
          label="URL del CV"
          type="url"
          placeholder="drive.google.com/... | onedrive.com/..."
        />

        <InputGroup
          id="status"
          label="Estatus de la solicitud"
          as="select"
        >
          <option value="saved">Guardada</option>
          <option value="applied">Aplicada</option>
          <option value="in_process">En proceso</option>
          <option value="offer_received">Oferta recibida</option>
          <option value="rejected">Rechazado</option>
          <option value="withdrawn">Retirada</option>
        </InputGroup>

        <InputGroup
          id="applied_at"
          label="Aplicada el"
          type="date"
        />

        <InputGroup
          id="notes"
          label="Notas"
          as="textarea"
        />

        <button type="submit">Agregar oferta</button>
      </form>
    </div>
  )
}
