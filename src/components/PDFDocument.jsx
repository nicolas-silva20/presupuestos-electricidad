import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image, Font } from '@react-pdf/renderer';
import { company } from '../config/company';
import { formatCurrencyAR } from '../utils/formatCurrencyAR';

Font.registerHyphenationCallback(word => {
  if (!word) return [''];
  if (word.length <= 20) return [word];
  return word.split('');
});

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Helvetica',
    fontSize: 10,
    padding: 0,
    color: '#333',
  },
  content: {
    marginTop: 24,
    marginHorizontal: 28,
    marginBottom: 34,
  },
  pageBorder: {
    position: 'absolute',
    top: 24,
    left: 24,
    right: 24,
    bottom: 24,
    borderWidth: 2,
    borderColor: '#333',
  },
  header: {
    height: 120,
    borderBottomWidth: 2,
    borderBottomColor: '#333',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    color: '#888',
    fontSize: 14,
  },
  infoSection: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: '#333',
  },
  infoColumn: {
    width: '50%',
    padding: 10,
  },
  rightColumn: {
    borderLeftWidth: 2,
    borderLeftColor: '#333',
  },
  infoTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11,
    marginBottom: 5,
  },
  infoText: {
    marginBottom: 2,
  },
  clientRow: {
    flexDirection: 'row',
    marginBottom: 3,
  },
  clientLabel: {
    fontFamily: 'Helvetica-Bold',
    width: '30%',
  },
  clientValue: {
    width: '70%',
    flexGrow: 1,
    flexShrink: 1,
  },
  dateSection: {
    flexDirection: 'row',
    backgroundColor: '#f5a623',
    color: '#000',
    borderBottomWidth: 2,
    borderBottomColor: '#333',
    alignItems: 'center',
  },
  dateCol: {
    padding: 5,
    fontFamily: 'Helvetica-Bold',
  },
  dateValueCol: {
    padding: 5,
  },
  borderRight: {
    borderRightWidth: 2,
    borderRightColor: '#333',
  },
  table: {
    display: 'table',
    width: '100%',
    borderBottomWidth: 2,
    borderBottomColor: '#333',
  },
  tableInset: {
    paddingHorizontal: 2,
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  tableHeader: {
    backgroundColor: '#f2f2f2',
  },
  tableColHeader: {
    padding: 5,
    fontFamily: 'Helvetica-Bold',
    borderBottomWidth: 2,
    borderBottomColor: '#333',
  },
  tableCol: {
    padding: 5,
    borderRightWidth: 1,
    borderRightColor: '#ccc',
    flexShrink: 1,
  },
  tableColLast: {
    borderRightWidth: 0,
  },
  descriptionCell: {
    flexDirection: 'column',
    flexGrow: 1,
    flexShrink: 1,
  },
  descriptionFirstLine: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  itemNumber: {
    width: 14,
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: '#333',
    lineHeight: 1.25,
  },
  descriptionBody: {
    flexGrow: 1,
    flexShrink: 1,
  },
  wDesc: { width: '58.34%' },
  wUnits: { width: '8.33%' },
  wPrice: { width: '16.66%' },
  wTotal: { width: '16.67%' },
  textLeft: { textAlign: 'left' },
  textCenter: { textAlign: 'center' },
  textRight: { textAlign: 'right' },
  descriptionText: {
    fontSize: 9,
    color: '#333',
    lineHeight: 1.25,
  },
  customDescriptionText: {
    fontSize: 9,
    color: '#333',
    lineHeight: 1.25,
    marginTop: 2,
  },
  totalsOuter: {
    marginTop: 16,
    marginBottom: 8,
    alignItems: 'flex-end',
    width: '100%',
    paddingRight: 8,
  },
  totalsBox: {
    width: 260,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    backgroundColor: '#fafafa',
    marginRight: 2,
  },
  totalsLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  totalsLineLast: {
    borderBottomWidth: 0,
  },
  totalsLabel: {
    fontSize: 10,
    color: '#222',
    fontFamily: 'Helvetica-Bold',
  },
  totalsValue: {
    fontSize: 10,
    color: '#222',
  },
  totalsGrandLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  totalsGrandText: {
    fontSize: 13,
    color: '#111',
    fontFamily: 'Helvetica-Bold',
  },
  observationsSection: {
    marginTop: 16,
    fontSize: 10,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  observationsTitle: {
    fontFamily: 'Helvetica-Bold',
    marginBottom: 2,
  },
  signatureBlock: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    minHeight: 180,
    marginTop: 30,
  },
  signatureConfection: {
    width: '45%',
    textAlign: 'center',
    flexDirection: 'column',
    alignItems: 'center',
  },
  signatureAcceptance: {
    width: '35%',
    textAlign: 'center',
    flexDirection: 'column',
    alignItems: 'center',
  },
  signatureLineTop: {
    borderTopWidth: 2,
    borderTopColor: '#333',
    marginTop: 10,
    paddingTop: 5,
    width: '100%',
    alignItems: 'center',
  },
  signatureLineTopAcceptance: {
    borderTopWidth: 2,
    borderTopColor: '#333',
    marginTop: 40,
    paddingTop: 4,
    width: '100%',
    alignItems: 'center',
  },
});

const PDFDocument = ({ data }) => {

    const { client, lineItems, discount, iva, date, validity: _validity, extraObservation } = data;
    const membreteUrl = company?.branding?.membreteUrl;
    const signatureUrl = company?.branding?.signatureUrl;
    const signatureName = company?.branding?.signatureName;
    // Filtrar items vacíos (sin descripción y sin customDescription)
    const filteredLineItems = (lineItems || []).filter(
      item => (item.description && item.description.trim() !== '') || (item.customDescription && item.customDescription.trim() !== '')
    );

    const subTotal = filteredLineItems.reduce((acc, item) => acc + (item.price * item.units), 0);
    const discountAmount = (subTotal * discount) / 100;
    const subTotalWithDiscount = subTotal - discountAmount;
    const ivaAmount = (subTotalWithDiscount * iva) / 100;
    const total = subTotalWithDiscount + ivaAmount;

    return (
      <Document>
        <Page size="A4" style={styles.page}>
          <View fixed style={styles.pageBorder} />
          <View style={styles.content}>
            <View style={styles.header}>
              {membreteUrl ? (
                <Image
                  src={membreteUrl}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <Text style={styles.headerText}>{company.name || 'Presupuesto'}</Text>
              )}
            </View>

            <View style={styles.infoSection}>
              <View style={styles.infoColumn}>
                {company.name ? <Text style={styles.infoTitle}>{company.name}</Text> : null}
                {company.address ? <Text style={styles.infoText}>{company.address}</Text> : null}
                {company.cuit ? <Text style={styles.infoText}>CUIT-NIF: {company.cuit}</Text> : null}
                {company.phone ? <Text style={styles.infoText}>Teléfono: {company.phone}</Text> : null}
                {company.email ? <Text style={styles.infoText}>E-mail: {company.email}</Text> : null}
              </View>
              <View style={[styles.infoColumn, styles.rightColumn]}>
                <View style={styles.clientRow}><Text style={styles.clientLabel}>Nombre:</Text><Text style={styles.clientValue}>{client.name}</Text></View>
                <View style={styles.clientRow}><Text style={styles.clientLabel}>Dirección:</Text><Text style={styles.clientValue}>{client.address}</Text></View>
                <View style={styles.clientRow}><Text style={styles.clientLabel}>CUIT/NIF:</Text><Text style={styles.clientValue}>{client.cuit}</Text></View>
                <View style={styles.clientRow}><Text style={styles.clientLabel}>Teléfono:</Text><Text style={styles.clientValue}>{client.phone}</Text></View>
                <View style={styles.clientRow}><Text style={styles.clientLabel}>E-mail:</Text><Text style={styles.clientValue}>{client.email}</Text></View>
              </View>
            </View>

            <View style={styles.dateSection}>
              <Text style={[styles.dateCol, styles.borderRight, {width: '25%'}]}>Fecha presupuesto</Text>
              <Text style={[styles.dateValueCol, styles.borderRight, {width: '25%'}]}>{
                (() => {
                  if (!date) return '';
                  const d = new Date(date);
                  const day = String(d.getDate()).padStart(2, '0');
                  const month = String(d.getMonth() + 1).padStart(2, '0');
                  const year = d.getFullYear();
                  return `${day}/${month}/${year}`;
                })()
              }</Text>
              <Text style={[styles.dateCol, styles.borderRight, {width: '25%'}]}>Validez:</Text>
              <Text style={[styles.dateValueCol, {width: '25%'}]}>30 días</Text>
            </View>

            <View style={[styles.table, styles.tableInset]}>
              <View style={[styles.tableRow, styles.tableHeader]}>
                <Text style={[styles.tableColHeader, styles.wDesc, styles.textLeft]}>DESCRIPCIÓN</Text>
                <Text style={[styles.tableColHeader, styles.wUnits, styles.textCenter]}>UNIDADES</Text>
                <Text style={[styles.tableColHeader, styles.wPrice, styles.textRight]}>PRECIO</Text>
                <Text style={[styles.tableColHeader, styles.wTotal, styles.textRight]}>TOTAL</Text>
              </View>
              {filteredLineItems.map((item, index) => (
                <View key={index} style={[styles.tableRow, index % 2 !== 0 ? {backgroundColor: '#f9f9f9'} : {}]}>
                  <View style={[styles.tableCol, styles.wDesc, styles.descriptionCell]}>
                    <View style={styles.descriptionFirstLine}>
                      <Text style={styles.itemNumber}>{index + 1}.</Text>
                      <View style={styles.descriptionBody}>
                        {item.description && <Text style={styles.descriptionText}>{item.description}</Text>}
                        {!item.description && item.customDescription && (
                          <Text style={styles.descriptionText}>{item.customDescription}</Text>
                        )}
                      </View>
                    </View>
                    {item.description && item.customDescription && (
                      <Text style={[styles.customDescriptionText, { marginLeft: 14 }]}>{item.customDescription}</Text>
                    )}
                  </View>
                  <Text style={[styles.tableCol, styles.wUnits, styles.textCenter]}>{item.units}</Text>
                  <Text style={[styles.tableCol, styles.wPrice, styles.textRight]}>{formatCurrencyAR(item.price || 0)}</Text>
                  <Text style={[styles.tableCol, styles.tableColLast, styles.wTotal, styles.textRight]}>
                    {formatCurrencyAR((item.units || 0) * (item.price || 0))}
                  </Text>
                </View>
              ))}
            </View>

            {/* Totales alineados y divididos */}
            <View style={styles.totalsOuter} wrap={false}>
              <View style={styles.totalsBox}>
                <View style={styles.totalsLine}>
                  <Text style={styles.totalsLabel}>Total sin descuento</Text>
                  <Text style={styles.totalsValue}>{formatCurrencyAR(subTotal)}</Text>
                </View>
                <View style={styles.totalsLine}>
                  <Text style={styles.totalsLabel}>Descuento</Text>
                  <Text style={styles.totalsValue}>{formatCurrencyAR(-discountAmount)}</Text>
                </View>
                <View style={styles.totalsLine}>
                  <Text style={styles.totalsLabel}>IVA</Text>
                  <Text style={styles.totalsValue}>+{formatCurrencyAR(ivaAmount)}</Text>
                </View>
                <View style={[styles.totalsGrandLine, styles.totalsLineLast]}>
                  <Text style={styles.totalsGrandText}>Total</Text>
                  <Text style={styles.totalsGrandText}>{formatCurrencyAR(total)}</Text>
                </View>
              </View>
            </View>

            {/* Observaciones y disclaimer */}
            <View style={styles.observationsSection} minPresenceAhead={120}>
              <Text style={styles.observationsTitle}>Observaciones:</Text>
              <View style={{ marginLeft: 10 }}>
                <Text>- En caso de aceptarse el presupuesto:</Text>
                <View style={{ marginLeft: 16 }}>
                  <Text>• Si se ha abonado una visita previa, el valor de dicha visita se descontará de dicho presupuesto.</Text>
                  <Text>• El inicio de la obra se arranca con el 50% del presupuesto como anticipo y el otro 50% al finalizar. Según la dimensión de la obra, se reevaluará este punto.</Text>
                </View>
                {extraObservation && extraObservation.trim() !== '' && (
                  <Text style={{ marginTop: 4, color: '#333' }}>- {extraObservation}</Text>
                )}
              </View>
            </View>

          {/* Bloque de firmas: imagen grande y aceptación chica, juntas */}
          <View style={styles.signatureBlock} wrap={false} minPresenceAhead={200}>
            {/* Firma de quien confecciona */}
            <View style={styles.signatureConfection}>
              {signatureUrl ? (
                <Image
                  src={signatureUrl}
                  style={{ width: 210, height: 100, objectFit: 'contain', marginBottom: 0 }}
                />
              ) : null}
              {signatureName ? (
                <Text style={{ fontSize: 13, marginTop: 0, marginBottom: 0 }}>{signatureName}</Text>
              ) : null}
              <View style={styles.signatureLineTop}>
                <Text style={{ marginTop: 2, fontSize: 10 }}>
                  Firma de quien confecciona el presupuesto
                </Text>
              </View>
            </View>
            {/* Firma de aceptación del cliente */}
            <View style={styles.signatureAcceptance}>
              <View style={styles.signatureLineTopAcceptance}>
                <Text style={{ marginTop: 2, fontSize: 8 }}>
                  Firma de aceptación del cliente
                </Text>
              </View>
            </View>
          </View>
          </View>
        </Page>
      </Document>
    );
}

export default PDFDocument;
