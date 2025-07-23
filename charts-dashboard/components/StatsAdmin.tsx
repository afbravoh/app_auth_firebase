"use client"

import { useState, useEffect, type FormEvent } from "react"
import { Button } from "@components/ui/Button"
import { Input } from "@components/ui/Input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@components/ui/Card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@components/ui/Table"
import { Alert, AlertDescription } from "@components/ui/Alert"
import { PencilIcon, Trash2Icon, PlusIcon, ArrowUpIcon, ArrowDownIcon } from "lucide-react"

interface Stat {
  id: string
  name: string
  category: string
  value: number
  unit: string
  date: string
}

type SortKey = keyof Pick<Stat, "name" | "value" | "date">

export function StatsAdmin() {
  const [stats, setStats] = useState<Stat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [newStat, setNewStat] = useState<Omit<Stat, "date">>({
    id: "",
    name: "",
    category: "",
    value: 0,
    unit: "",
  })
  const [editingStat, setEditingStat] = useState<Stat | null>(null)

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(5)
  const [totalItems, setTotalItems] = useState(0)
  const [totalPages, setTotalPages] = useState(1)

  // Sorting states
  const [sortBy, setSortBy] = useState<SortKey>("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const fetchStats = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(
        `/api/stats?page=${currentPage}&limit=${itemsPerPage}&sortBy=${sortBy}&order=${sortOrder}`,
      )
      if (!response.ok) {
        throw new Error("Failed to load data.")
      }
      const { data, totalItems, totalPages } = await response.json()
      setStats(data)
      setTotalItems(totalItems)
      setTotalPages(totalPages)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
  }, [currentPage, itemsPerPage, sortBy, sortOrder])

  const handleAddStat = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    try {
      const statToAdd = { ...newStat, date: new Date().toISOString() }
      const response = await fetch("/api/stats", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(statToAdd),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to add statistic.")
      }

      setCurrentPage(1)
      await fetchStats()
      setNewStat({ id: "", name: "", category: "", value: 0, unit: "" })
    } catch (err: any) {
      setError(err.message)
    }
  }

  const handleUpdateStat = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!editingStat) return

    setError(null)
    try {
      const response = await fetch(`/api/stats/${editingStat.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editingStat),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to update statistic.")
      }

      await fetchStats()
      setEditingStat(null)
    } catch (err: any) {
      setError(err.message)
    }
  }

  const handleDeleteStat = async (id: string) => {
    setError(null)
    if (!confirm("Are you sure you want to delete this statistic?")) {
      return
    }
    try {
      const response = await fetch(`/api/stats/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to delete statistic.")
      }

      if (stats.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1)
      } else {
        await fetchStats()
      }
    } catch (err: any) {
      setError(err.message)
    }
  }

  const handleSort = (column: SortKey) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortBy(column)
      setSortOrder("asc")
    }
  }

  const renderSortIcon = (column: SortKey) => {
    if (sortBy === column) {
      return sortOrder === "asc" ? <ArrowUpIcon className="sort-icon" /> : <ArrowDownIcon className="sort-icon" />
    }
    return null
  }

  return (
    <div className="stats-admin">
      <h1 className="stats-admin__title">Statistics Manager</h1>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>
            <strong>Error:</strong> {error}
          </AlertDescription>
        </Alert>
      )}

      {/* Add new statistic form */}
      <Card className="stats-admin__card">
        <CardHeader>
          <CardTitle>Add New Statistic</CardTitle>
          <CardDescription>Enter the details to add a new data point.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddStat} className="stats-form">
            <Input
              id="new-id"
              label="ID"
              value={newStat.id}
              onChange={(e) => setNewStat({ ...newStat, id: e.target.value })}
              placeholder="e.g., STAT004"
              required
            />
            <Input
              id="new-name"
              label="Name"
              value={newStat.name}
              onChange={(e) => setNewStat({ ...newStat, name: e.target.value })}
              placeholder="e.g., Daily Visits"
              required
            />
            <Input
              id="new-category"
              label="Category"
              value={newStat.category}
              onChange={(e) => setNewStat({ ...newStat, category: e.target.value })}
              placeholder="e.g., Web"
            />
            <Input
              id="new-value"
              label="Value"
              type="number"
              value={newStat.value}
              onChange={(e) => setNewStat({ ...newStat, value: Number.parseFloat(e.target.value) })}
              placeholder="e.g., 1500"
              required
            />
            <Input
              id="new-unit"
              label="Unit"
              value={newStat.unit}
              onChange={(e) => setNewStat({ ...newStat, unit: e.target.value })}
              placeholder="e.g., visits"
            />
            <div className="stats-form__actions">
              <Button type="submit">
                <PlusIcon className="button-icon" /> Add Statistic
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Edit statistic form */}
      {editingStat && (
        <Card className="stats-admin__card" primaryBorder>
          <CardHeader>
            <CardTitle>Edit Statistic: {editingStat.id}</CardTitle>
            <CardDescription>Modify the details of the selected statistic.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdateStat} className="stats-form">
              <Input
                id="edit-name"
                label="Name"
                value={editingStat.name}
                onChange={(e) => setEditingStat({ ...editingStat, name: e.target.value })}
                required
              />
              <Input
                id="edit-category"
                label="Category"
                value={editingStat.category}
                onChange={(e) => setEditingStat({ ...editingStat, category: e.target.value })}
              />
              <Input
                id="edit-value"
                label="Value"
                type="number"
                value={editingStat.value}
                onChange={(e) => setEditingStat({ ...editingStat, value: Number.parseFloat(e.target.value) })}
                required
              />
              <Input
                id="edit-unit"
                label="Unit"
                value={editingStat.unit}
                onChange={(e) => setEditingStat({ ...editingStat, unit: e.target.value })}
              />
              <div className="stats-form__actions">
                <Button type="button" variant="outline" onClick={() => setEditingStat(null)}>
                  Cancel
                </Button>
                <Button type="submit" className="stats-form__submit">
                  <PencilIcon className="button-icon" /> Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Statistics table */}
      <Card className="stats-admin__card">
        <CardHeader>
          <CardTitle>Existing Statistics</CardTitle>
          <CardDescription>List of all available data points.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
          ) : stats.length === 0 ? (
            <p className="empty-state">No statistics to display. Add one!</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead className="table__head--sortable" onClick={() => handleSort("name")}>
                    Name {renderSortIcon("name")}
                  </TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="table__head--sortable" onClick={() => handleSort("value")}>
                    Value {renderSortIcon("value")}
                  </TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead className="table__head--sortable" onClick={() => handleSort("date")}>
                    Date {renderSortIcon("date")}
                  </TableHead>
                  <TableHead className="table__head">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.map((stat) => (
                  <TableRow key={stat.id}>
                    <TableCell className="table__cell--font-medium">{stat.id}</TableCell>
                    <TableCell>{stat.name}</TableCell>
                    <TableCell>{stat.category}</TableCell>
                    <TableCell>{stat.value}</TableCell>
                    <TableCell>{stat.unit}</TableCell>
                    <TableCell>{new Date(stat.date).toLocaleDateString()}</TableCell>
                    <TableCell className="table__cell--actions">
                      <Button size="icon" onClick={() => setEditingStat(stat)}>
                        <PencilIcon className="button-icon" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <Button variant="destructive" size="icon" onClick={() => handleDeleteStat(stat.id)}>
                        <Trash2Icon className="button-icon" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
        <div className="pagination">
          <Button variant="outline" onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1}>
            Previous
          </Button>
          <span className="pagination__info">
            Page {currentPage} of {totalPages} ({totalItems} items)
          </span>
          <Button
            variant="outline"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </Card>
    </div>
  )
}