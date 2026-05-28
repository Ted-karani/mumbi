import React, { createContext, useContext, useState } from 'react'
import { cn } from '@/lib/utils'

const TabsContext = createContext({})

export function Tabs({ defaultValue, value, onValueChange, className, children, ...props }) {
  const [active, setActive] = useState(defaultValue)
  const current = value !== undefined ? value : active
  const change = (v) => { setActive(v); onValueChange?.(v) }
  return (
    <TabsContext.Provider value={{ current, change }}>
      <div className={cn('', className)} {...props}>{children}</div>
    </TabsContext.Provider>
  )
}

export const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground', className)} {...props} />
))
TabsList.displayName = 'TabsList'

export const TabsTrigger = React.forwardRef(({ className, value, children, ...props }, ref) => {
  const { current, change } = useContext(TabsContext)
  return (
    <button ref={ref} onClick={() => change(value)} data-state={current === value ? 'active' : 'inactive'}
      className={cn('inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow', className)} {...props}>
      {children}
    </button>
  )
})
TabsTrigger.displayName = 'TabsTrigger'

export const TabsContent = React.forwardRef(({ className, value, ...props }, ref) => {
  const { current } = useContext(TabsContext)
  if (current !== value) return null
  return <div ref={ref} className={cn('mt-2', className)} {...props} />
})
TabsContent.displayName = 'TabsContent'
