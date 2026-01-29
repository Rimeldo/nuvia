"use client"
import {useEffect, useState} from 'react'

export type Lang = 'en' | 'es'

export function useLang() {
  const [lang, setLang] = useState<Lang>('en')

  useEffect(()=>{
    try{
      const stored = localStorage.getItem('nuvia-lang') as Lang | null
      if(stored) setLang(stored)
    }catch(e){}
  }, [])

  useEffect(()=>{
    try{ localStorage.setItem('nuvia-lang', lang) }catch(e){}
  }, [lang])

  return {lang, setLang}
}
