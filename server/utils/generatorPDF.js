const PDFDocument = require('pdfkit');

exports.generateInvoicePDF = (invoice, client, res) => {
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=invoice-${invoice.invoiceNumber}.pdf`);
  doc.pipe(res);

  doc.fontSize(24).text('INVOICE', { align: 'right' });
  doc.fontSize(12).text(`Invoice #: ${invoice.invoiceNumber}`, { align: 'right' });
  doc.text(`Due Date: ${invoice.dueDate?.toDateString()}`, { align: 'right' });
  doc.moveDown();
  doc.text(`Bill To: ${client.name}`);
  doc.text(`Email: ${client.email}`);
  doc.moveDown();

  invoice.items.forEach(item => {
    doc.text(`${item.description} - Qty: ${item.quantity} x ₹${item.rate} = ₹${item.amount}`);
  });

  doc.moveDown();
  doc.fontSize(14).text(`Total: ₹${invoice.totalAmount}`, { align: 'right' });
  doc.end();
};