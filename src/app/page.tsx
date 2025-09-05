import { HeroOndo } from '@/components/ui/hero-ondo'
import { TokenizedStocksTable } from '@/components/ui/tokenized-stocks-table'
import { DonationQRCode } from '@/components/donation-qr-code'
import { tokenizedStocks } from '@/lib/stocks-data'

export default function Home() {
  return (
    <main className="bg-gray-50">
      <HeroOndo />
      <TokenizedStocksTable stocks={tokenizedStocks} />
      
      {/* Donation Section */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <DonationQRCode />
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center text-sm text-gray-600">
            <p>
              This is an unofficial directory of tokenized stock contracts on Ondo Finance.
            </p>
            <p className="mt-2">
              Always verify contract addresses on{" "}
              <a
                href="https://app.ondo.finance"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black font-medium hover:underline"
              >
                app.ondo.finance
              </a>{" "}
              before transacting.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}