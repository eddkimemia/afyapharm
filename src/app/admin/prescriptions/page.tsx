'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function AdminPrescriptionsPage() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'prescriptions'],
    queryFn: () => fetch('/api/admin/prescriptions').then(r => r.json()),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      fetch('/api/admin/prescriptions', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, status }) }).then(r => r.json()),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin', 'prescriptions'] }); toast.success('Prescription updated'); },
  });

  const prescriptions = data?.prescriptions || [];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Prescriptions</h1>
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-gray-500">
                <th className="p-3 font-medium">Name</th>
                <th className="p-3 font-medium">Contact</th>
                <th className="p-3 font-medium">File</th>
                <th className="p-3 font-medium">Notes</th>
                <th className="p-3 font-medium">Status</th>
                <th className="p-3 font-medium">Date</th>
                <th className="p-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.map((p: any) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="p-3 font-medium">{p.name}</td>
                  <td className="p-3">
                    {p.email && <p className="text-xs">{p.email}</p>}
                    {p.phone && <p className="text-xs">{p.phone}</p>}
                  </td>
                  <td className="p-3">
                    <a href={p.fileUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-xs">View file</a>
                  </td>
                  <td className="p-3 text-xs text-gray-500 max-w-[200px] truncate">{p.notes || '-'}</td>
                  <td className="p-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      p.status === 'approved' ? 'bg-green-100 text-green-700' :
                      p.status === 'rejected' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>{p.status}</span>
                  </td>
                  <td className="p-3 text-xs text-gray-500">{new Date(p.createdAt).toLocaleDateString()}</td>
                  <td className="p-3">
                    <select
                      value={p.status}
                      onChange={e => updateMutation.mutate({ id: p.id, status: e.target.value })}
                      className="text-xs border rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary/20"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
              {!isLoading && prescriptions.length === 0 && (
                <tr><td colSpan={7} className="p-8 text-center text-gray-500">No prescriptions uploaded</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
