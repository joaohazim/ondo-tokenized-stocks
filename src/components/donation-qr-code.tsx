"use client"

import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Copy, Check } from 'lucide-react'

export function DonationQRCode() {
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const ethAddress = '0xcFB80fcd0c57B912E5a444d2B9e46c2ca25c0e62'

  useEffect(() => {
    QRCode.toDataURL(ethAddress, {
      width: 160,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    })
      .then(url => {
        setQrCodeUrl(url)
      })
      .catch(err => {
        console.error('Error generating QR code:', err)
      })
  }, [])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(ethAddress)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="w-full bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-3 text-gray-900">Support This Project</h3>
          <p className="text-gray-600 mb-4">
            If you find this directory helpful, consider supporting our work with an Ethereum donation.
          </p>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Ethereum Address:</p>
            <div className="flex items-center gap-2">
              <div className="bg-gray-50 p-2 rounded-lg border border-gray-200 overflow-x-auto flex-1">
                <p className="text-xs font-mono text-gray-800 whitespace-nowrap">
                  {ethAddress}
                </p>
              </div>
              <button
                onClick={copyToClipboard}
                className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center justify-center"
                title="Copy address"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-600" />
                )}
              </button>
            </div>
          </div>
        </div>
        <div className="flex-shrink-0">
          {qrCodeUrl && (
            <div className="bg-white p-3 rounded-lg shadow-md border border-gray-200">
              <img 
                src={qrCodeUrl} 
                alt="Ethereum donation QR code" 
                className="w-[160px] h-[160px]"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}