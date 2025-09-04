import React from 'react'

interface RichTextRendererProps {
  content: any
  className?: string
}

export function RichTextRenderer({ content, className = '' }: RichTextRendererProps) {
  // Handle different content types
  if (!content) {
    return null
  }

  // Debug logging in development
  if (process.env.NODE_ENV === 'development') {
    console.log('RichTextRenderer received content:', content)
  }

  // If content is already a string (HTML), render it directly
  if (typeof content === 'string') {
    return (
      <div 
        className={`prose prose-lg max-w-none text-muted-foreground ${className}`}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    )
  }

  // If content is a Lexical editor JSON structure
  if (content.root && content.root.children) {
    return (
      <div className={`prose prose-lg max-w-none text-muted-foreground ${className}`}>
        {renderLexicalContent(content.root.children)}
      </div>
    )
  }

  // If content is an array of blocks
  if (Array.isArray(content)) {
    return (
      <div className={`prose prose-lg max-w-none text-muted-foreground ${className}`}>
        {content.map((block, index) => renderBlock(block, index))}
      </div>
    )
  }

  // Fallback for unknown content types
  return (
    <div className={`prose prose-lg max-w-none text-muted-foreground ${className}`}>
      <p>Content not available</p>
    </div>
  )
}

function renderLexicalContent(children: any[]): React.ReactNode {
  if (!children || !Array.isArray(children)) {
    return null
  }

  return children.map((child, index) => {
    if (!child) return null

    // Handle different node types
    switch (child.type) {
      case 'paragraph':
        return (
          <p key={index} className="mb-4">
            {child.children?.map((textChild: any, textIndex: number) => 
              renderTextNode(textChild, textIndex)
            )}
          </p>
        )
      
      case 'heading':
        const headingLevel = child.tag || 2
        const headingClasses = {
          1: 'text-4xl font-bold mb-6 mt-8',
          2: 'text-3xl font-bold mb-5 mt-7',
          3: 'text-2xl font-bold mb-4 mt-6',
          4: 'text-xl font-bold mb-3 mt-5',
          5: 'text-lg font-bold mb-3 mt-4',
          6: 'text-base font-bold mb-2 mt-3'
        }
        
        // Create heading element based on level
        const headingContent = child.children?.map((textChild: any, textIndex: number) => 
          renderTextNode(textChild, textIndex)
        )
        
        switch (headingLevel) {
          case 1:
            return <h1 key={index} className={headingClasses[1]}>{headingContent}</h1>
          case 2:
            return <h2 key={index} className={headingClasses[2]}>{headingContent}</h2>
          case 3:
            return <h3 key={index} className={headingClasses[3]}>{headingContent}</h3>
          case 4:
            return <h4 key={index} className={headingClasses[4]}>{headingContent}</h4>
          case 5:
            return <h5 key={index} className={headingClasses[5]}>{headingContent}</h5>
          case 6:
            return <h6 key={index} className={headingClasses[6]}>{headingContent}</h6>
          default:
            return <h2 key={index} className={headingClasses[2]}>{headingContent}</h2>
        }
      
      case 'list':
        const ListTag = child.listType === 'bullet' ? 'ul' : 'ol'
        const listClasses = child.listType === 'bullet' ? 'list-disc pl-6 mb-4' : 'list-decimal pl-6 mb-4'
        return (
          <ListTag key={index} className={listClasses}>
            {child.children?.map((listItem: any, itemIndex: number) => (
              <li key={itemIndex} className="mb-2">
                {listItem.children?.map((textChild: any, textIndex: number) => 
                  renderTextNode(textChild, textIndex)
                )}
              </li>
            ))}
          </ListTag>
        )
      
      case 'quote':
        return (
          <blockquote key={index} className="border-l-4 border-primary pl-4 italic mb-4 bg-muted/50 py-2">
            {child.children?.map((textChild: any, textIndex: number) => 
              renderTextNode(textChild, textIndex)
            )}
          </blockquote>
        )
      
      case 'code':
        return (
          <pre key={index} className="bg-muted p-4 rounded-lg overflow-x-auto mb-4">
            <code className="text-sm">
              {child.children?.map((textChild: any, textIndex: number) => 
                renderTextNode(textChild, textIndex)
              )}
            </code>
          </pre>
        )
      
      case 'link':
        return (
          <a 
            key={index} 
            href={child.url} 
            className="text-primary hover:underline"
            target={child.newTab ? '_blank' : undefined}
            rel={child.newTab ? 'noopener noreferrer' : undefined}
          >
            {child.children?.map((textChild: any, textIndex: number) => 
              renderTextNode(textChild, textIndex)
            )}
          </a>
        )
      
      case 'upload':
        // Handle uploaded images
        if (child.value && child.value.url) {
          return (
            <div key={index} className="my-6">
              <img 
                src={child.value.url} 
                alt={child.value.alt || ''} 
                className="max-w-full h-auto rounded-lg"
              />
              {child.value.caption && (
                <p className="text-sm text-muted-foreground mt-2 text-center italic">
                  {child.value.caption}
                </p>
              )}
            </div>
          )
        }
        return null
      
      case 'relationship':
        // Handle relationship fields (like embedded content)
        if (child.value && child.value.title) {
          return (
            <div key={index} className="my-4 p-4 border border-border rounded-lg bg-muted/30">
              <h4 className="font-semibold mb-2">{child.value.title}</h4>
              {child.value.content && (
                <div className="text-sm text-muted-foreground">
                  {typeof child.value.content === 'string' 
                    ? child.value.content 
                    : 'Related content available'
                  }
                </div>
              )}
            </div>
          )
        }
        return null
      
      case 'hr':
        return <hr key={index} className="my-8 border-border" />
      
      case 'table':
        return (
          <div key={index} className="overflow-x-auto my-6">
            <table className="min-w-full border border-border rounded-lg">
              <tbody>
                {child.children?.map((row: any, rowIndex: number) => (
                  <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-muted/30' : ''}>
                    {row.children?.map((cell: any, cellIndex: number) => (
                      <td key={cellIndex} className="border border-border p-3">
                        {cell.children?.map((textChild: any, textIndex: number) => 
                          renderTextNode(textChild, textIndex)
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      
      default:
        // Handle unknown types by trying to render children
        if (child.children) {
          return (
            <div key={index} className="mb-4">
              {child.children.map((textChild: any, textIndex: number) => 
                renderTextNode(textChild, textIndex)
              )}
            </div>
          )
        }
        return null
    }
  })
}

function renderTextNode(node: any, index: number): React.ReactNode {
  if (!node) return null

  // Handle different text node types
  if (node.type === 'text') {
    let text = node.text || ''
    
    // Apply formatting
    if (node.format) {
      if (node.format.bold) {
        text = <strong key={index}>{text}</strong>
      }
      if (node.format.italic) {
        text = <em key={index}>{text}</em>
      }
      if (node.format.underline) {
        text = <u key={index}>{text}</u>
      }
      if (node.format.strikethrough) {
        text = <del key={index}>{text}</del>
      }
      if (node.format.code) {
        text = <code key={index} className="bg-muted px-1 py-0.5 rounded text-sm">{text}</code>
      }
      if (node.format.subscript) {
        text = <sub key={index}>{text}</sub>
      }
      if (node.format.superscript) {
        text = <sup key={index}>{text}</sup>
      }
    }

    return text
  }
  
  if (node.type === 'linebreak') {
    return <br key={index} />
  }

  // Handle links within text
  if (node.type === 'link') {
    return (
      <a 
        key={index} 
        href={node.url} 
        className="text-primary hover:underline"
        target={node.newTab ? '_blank' : undefined}
        rel={node.newTab ? 'noopener noreferrer' : undefined}
      >
        {node.children?.map((child: any, childIndex: number) => 
          renderTextNode(child, childIndex)
        )}
      </a>
    )
  }

  // Fallback for other node types
  if (typeof node === 'string') {
    return node
  }

  // If it's an object with children, try to render them
  if (node.children) {
    return node.children.map((child: any, childIndex: number) => 
      renderTextNode(child, childIndex)
    )
  }

  // If it's an object with text property
  if (node.text) {
    return node.text
  }

  // Last resort - return empty string to avoid React errors
  return ''
}

function renderBlock(block: any, index: number): React.ReactNode {
  if (!block) return null

  // Handle different block types
  switch (block.type) {
    case 'paragraph':
      return (
        <p key={index} className="mb-4">
          {block.children?.map((child: any, childIndex: number) => 
            renderTextNode(child, childIndex)
          )}
        </p>
      )
    
    case 'heading':
      const headingLevel = block.level || 2
      const headingClasses = {
        1: 'text-4xl font-bold mb-6 mt-8',
        2: 'text-3xl font-bold mb-5 mt-7',
        3: 'text-2xl font-bold mb-4 mt-6',
        4: 'text-xl font-bold mb-3 mt-5',
        5: 'text-lg font-bold mb-3 mt-4',
        6: 'text-base font-bold mb-2 mt-3'
      }
      
      const headingContent = block.children?.map((child: any, childIndex: number) => 
        renderTextNode(child, childIndex)
      )
      
      switch (headingLevel) {
        case 1:
          return <h1 key={index} className={headingClasses[1]}>{headingContent}</h1>
        case 2:
          return <h2 key={index} className={headingClasses[2]}>{headingContent}</h2>
        case 3:
          return <h3 key={index} className={headingClasses[3]}>{headingContent}</h3>
        case 4:
          return <h4 key={index} className={headingClasses[4]}>{headingContent}</h4>
        case 5:
          return <h5 key={index} className={headingClasses[5]}>{headingContent}</h5>
        case 6:
          return <h6 key={index} className={headingClasses[6]}>{headingContent}</h6>
        default:
          return <h2 key={index} className={headingClasses[2]}>{headingContent}</h2>
      }
    
    case 'list':
      const ListTag = block.listType === 'bullet' ? 'ul' : 'ol'
      const listClasses = block.listType === 'bullet' ? 'list-disc pl-6 mb-4' : 'list-decimal pl-6 mb-4'
      return (
        <ListTag key={index} className={listClasses}>
          {block.children?.map((listItem: any, itemIndex: number) => (
            <li key={itemIndex} className="mb-2">
              {listItem.children?.map((child: any, childIndex: number) => 
                renderTextNode(child, childIndex)
              )}
            </li>
          ))}
        </ListTag>
      )
    
    case 'quote':
      return (
        <blockquote key={index} className="border-l-4 border-primary pl-4 italic mb-4 bg-muted/50 py-2">
          {block.children?.map((child: any, childIndex: number) => 
            renderTextNode(child, childIndex)
          )}
        </blockquote>
      )
    
    case 'code':
      return (
        <pre key={index} className="bg-muted p-4 rounded-lg overflow-x-auto mb-4">
          <code className="text-sm">
            {block.children?.map((child: any, childIndex: number) => 
              renderTextNode(child, childIndex)
            )}
          </code>
        </pre>
      )
    
    default:
      return (
        <div key={index} className="mb-4">
          {block.children?.map((child: any, childIndex: number) => 
            renderTextNode(child, childIndex)
          )}
        </div>
      )
  }
}