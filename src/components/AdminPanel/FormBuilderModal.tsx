import { useState } from 'react';
import { X, Plus, Trash2, GripVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'select' | 'checkbox';
  options?: string[];
}

interface CustomForm {
  id: string;
  name: string;
  fields: FormField[];
}

interface FormBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (form: CustomForm) => void;
  initialForm?: CustomForm | null;
}

export function FormBuilderModal({ isOpen, onClose, onSave, initialForm }: FormBuilderModalProps) {
  const [name, setName] = useState(initialForm?.name || '');
  const [fields, setFields] = useState<FormField[]>(initialForm?.fields || []);

  if (!isOpen) return null;

  const handleAddField = () => {
    const newField: FormField = {
      id: `field_${Date.now()}`,
      label: 'New Field',
      type: 'text',
    };
    setFields([...fields, newField]);
  };

  const handleUpdateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const handleRemoveField = (id: string) => {
    setFields(fields.filter(f => f.id !== id));
  };

  const handleAddOption = (fieldId: string) => {
    setFields(fields.map(f => {
      if (f.id === fieldId) {
        const options = f.options || [];
        return { ...f, options: [...options, `Option ${options.length + 1}`] };
      }
      return f;
    }));
  };

  const handleUpdateOption = (fieldId: string, index: number, value: string) => {
    setFields(fields.map(f => {
      if (f.id === fieldId && f.options) {
        const newOptions = [...f.options];
        newOptions[index] = value;
        return { ...f, options: newOptions };
      }
      return f;
    }));
  };

  const handleRemoveOption = (fieldId: string, index: number) => {
    setFields(fields.map(f => {
      if (f.id === fieldId && f.options) {
        const newOptions = f.options.filter((_, i) => i !== index);
        return { ...f, options: newOptions };
      }
      return f;
    }));
  };

  const handleSave = () => {
    if (!name.trim()) {
      alert('Please enter a form name');
      return;
    }
    if (fields.length === 0) {
      alert('Please add at least one field');
      return;
    }

    onSave({
      id: initialForm?.id || `form_${Date.now()}`,
      name,
      fields
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden"
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-800">
            {initialForm ? 'Edit Custom Form' : 'Create Custom Form'}
          </h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Form Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., B2B Lead Qualification"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Form Fields</h3>
                <button 
                  onClick={handleAddField}
                  className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 text-indigo-600 text-sm font-medium rounded-lg hover:bg-indigo-100 transition-colors"
                >
                  <Plus size={16} /> Add Field
                </button>
              </div>

              <div className="space-y-4">
                <AnimatePresence>
                  {fields.map((field, index) => (
                    <motion.div 
                      key={field.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                      className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex gap-4"
                    >
                      <div className="pt-2 cursor-grab text-slate-400 hover:text-slate-600">
                        <GripVertical size={20} />
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Field Label</label>
                            <input 
                              type="text" 
                              value={field.label}
                              onChange={(e) => handleUpdateField(field.id, { label: e.target.value })}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Field Type</label>
                            <select 
                              value={field.type}
                              onChange={(e) => handleUpdateField(field.id, { type: e.target.value as any })}
                              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none bg-white"
                            >
                              <option value="text">Text Input</option>
                              <option value="select">Dropdown Select</option>
                              <option value="checkbox">Checkbox</option>
                            </select>
                          </div>
                        </div>

                        {field.type === 'select' && (
                          <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <div className="flex items-center justify-between mb-2">
                              <label className="text-xs font-medium text-slate-600">Dropdown Options</label>
                              <button 
                                onClick={() => handleAddOption(field.id)}
                                className="text-xs text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1"
                              >
                                <Plus size={12} /> Add Option
                              </button>
                            </div>
                            <div className="space-y-2">
                              {(field.options || []).map((option, optIdx) => (
                                <div key={optIdx} className="flex items-center gap-2">
                                  <input 
                                    type="text" 
                                    value={option}
                                    onChange={(e) => handleUpdateOption(field.id, optIdx, e.target.value)}
                                    className="flex-1 px-2 py-1.5 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
                                  />
                                  <button 
                                    onClick={() => handleRemoveOption(field.id, optIdx)}
                                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                              ))}
                              {(!field.options || field.options.length === 0) && (
                                <p className="text-xs text-slate-500 italic">No options added yet.</p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="pt-1">
                        <button 
                          onClick={() => handleRemoveField(field.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Remove Field"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {fields.length === 0 && (
                  <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-xl bg-white">
                    <p className="text-slate-500 text-sm">No fields added yet. Click "Add Field" to start building your form.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-200 bg-white flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
          >
            Save Form
          </button>
        </div>
      </motion.div>
    </div>
  );
}
