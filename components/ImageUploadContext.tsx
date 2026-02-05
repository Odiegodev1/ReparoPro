"use client"

import { useRef, useState } from "react"
import Image from "next/image"

import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
} from "@/components/ui/context-menu"

export function ImageUploadContext({
  onGenerate,
}: {
  onGenerate: (file: File) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  function handleSelect(file: File) {
    setFile(file)
    setPreview(URL.createObjectURL(file))
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files?.[0]) {
      handleSelect(e.target.files[0])
    }
  }

  function removeImage() {
    setFile(null)
    setPreview(null)
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleInputChange}
      />

      <ContextMenu>
        <ContextMenuTrigger
          onClick={() => inputRef.current?.click()}
          className="relative flex aspect-video w-full max-w-md cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-black text-sm transition hover:bg-muted"
        >
          {!preview ? (
            <span className="text-muted-foreground">
              Clique ou arraste uma foto
            </span>
          ) : (
            <Image
              src={preview}
              alt="Preview"
              fill
              className="object-cover"
            />
          )}
        </ContextMenuTrigger>

        <ContextMenuContent className="w-48">
          <ContextMenuItem onClick={() => inputRef.current?.click()}>
            Trocar imagem
          </ContextMenuItem>

          {file && (
            <>
              <ContextMenuItem className="text-green-600" onClick={() => onGenerate(file)}>
                Gerar foto profissional
              </ContextMenuItem>

              <ContextMenuSeparator />

              <ContextMenuItem
                onClick={removeImage}
                className="text-red-600"
              >
                Remover imagem
              </ContextMenuItem>
            </>
          )}
        </ContextMenuContent>
      </ContextMenu>
    </>
  )
}
